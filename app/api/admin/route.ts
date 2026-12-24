import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { clearAdminCookie, createAdminToken, isAdminAuthenticated, setAdminCookie } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const loginSchema = z.object({
  action: z.literal("login"),
  email: z.string().email(),
  password: z.string().min(1).max(200),
});

const updateSchema = z.object({
  action: z.literal("lead-status"),
  id: z.string().min(1),
  status: z.enum(["NEW", "CONTACTED", "ADMITTED"]),
});

const contentSchema = z.object({
  action: z.enum(["save-notice", "save-gallery", "save-faq", "delete"]),
  type: z.enum(["notice", "gallery", "faq"]).optional(),
  id: z.string().optional(),
  data: z.record(z.string(), z.unknown()).optional(),
});

export async function GET() {
  try {
    if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const [enquiries, notices, gallery, faqs] = await Promise.all([
      prisma.admissionEnquiry.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.notice.findMany({ orderBy: [{ isPinned: "desc" }, { date: "desc" }] }),
      prisma.galleryItem.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.fAQ.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] }),
    ]);
    return NextResponse.json({ enquiries, notices, gallery, faqs });
  } catch (error) {
    console.error("GET /api/admin failed", error);
    return NextResponse.json({ error: "Unable to load admin data." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload: unknown = await request.json();
    const parsed = loginSchema.safeParse(payload);
    if (!parsed.success) return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
    const user = await prisma.adminUser.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
    if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
      return NextResponse.json({ error: "The email or password is incorrect." }, { status: 401 });
    }
    await setAdminCookie(createAdminToken(user.id));
    return NextResponse.json({ ok: true, name: user.name });
  } catch (error) {
    console.error("POST /api/admin failed", error);
    return NextResponse.json({ error: "Unable to sign in right now." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const payload: unknown = await request.json();
    const statusChange = updateSchema.safeParse(payload);
    if (statusChange.success) {
      const enquiry = await prisma.admissionEnquiry.update({
        where: { id: statusChange.data.id },
        data: { status: statusChange.data.status },
      });
      return NextResponse.json(enquiry);
    }

    const content = contentSchema.safeParse(payload);
    if (!content.success) return NextResponse.json({ error: "Invalid update." }, { status: 400 });
    const { action, type, id, data = {} } = content.data;
    if (action === "delete") {
      if (!id || !type) return NextResponse.json({ error: "A content type and ID are required." }, { status: 400 });
      if (type === "notice") await prisma.notice.delete({ where: { id } });
      else if (type === "gallery") await prisma.galleryItem.delete({ where: { id } });
      else await prisma.fAQ.delete({ where: { id } });
      return NextResponse.json({ ok: true });
    }
    if (action === "save-notice") {
      const input = z.object({
        title: z.string().trim().min(3).max(160),
        description: z.string().trim().min(3).max(2000),
        category: z.string().trim().min(2).max(40),
        imageUrl: z.string().url().optional().or(z.literal("")),
        isPinned: z.boolean().default(false),
        published: z.boolean().default(true),
      }).safeParse(data);
      if (!input.success) return NextResponse.json({ error: "Check notice fields." }, { status: 400 });
      const current = id ? await prisma.notice.findUnique({ where: { id } }) : null;
      const slug = current?.slug || `${input.data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${randomUUID().slice(0, 6)}`;
      const date = current?.date ?? new Date();
      const record = id
        ? await prisma.notice.update({ where: { id }, data: { ...input.data, summary: input.data.description, content: input.data.description, imageUrl: input.data.imageUrl || null, publishedAt: input.data.published ? current?.publishedAt ?? new Date() : null } })
        : await prisma.notice.create({ data: { ...input.data, slug, summary: input.data.description, content: input.data.description, imageUrl: input.data.imageUrl || null, date, publishedAt: input.data.published ? date : null } });
      return NextResponse.json(record);
    }
    if (action === "save-gallery") {
      const input = z.object({
        title: z.string().trim().min(2).max(120),
        category: z.string().trim().min(2).max(40),
        imageUrl: z.string().url(),
        altText: z.string().trim().min(4).max(240),
        published: z.boolean().default(true),
      }).safeParse(data);
      if (!input.success) return NextResponse.json({ error: "Check gallery fields." }, { status: 400 });
      const record = id
        ? await prisma.galleryItem.update({ where: { id }, data: input.data })
        : await prisma.galleryItem.create({ data: input.data });
      return NextResponse.json(record);
    }
    const input = z.object({
      question: z.string().trim().min(5).max(240),
      answer: z.string().trim().min(5).max(2000),
      category: z.string().trim().min(2).max(40),
      order: z.coerce.number().int().min(0).default(0),
      published: z.boolean().default(true),
    }).safeParse(data);
    if (!input.success) return NextResponse.json({ error: "Check FAQ fields." }, { status: 400 });
    const record = id
      ? await prisma.fAQ.update({ where: { id }, data: input.data })
      : await prisma.fAQ.create({ data: input.data });
    return NextResponse.json(record);
  } catch (error) {
    console.error("PATCH /api/admin failed", error);
    return NextResponse.json({ error: "Unable to save this change." }, { status: 500 });
  }
}

export async function DELETE() {
  await clearAdminCookie();
  return NextResponse.json({ ok: true });
}
