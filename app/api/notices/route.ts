import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const category = request.nextUrl.searchParams.get("category");
    const notices = await prisma.notice.findMany({
      where: { published: true, ...(category ? { category } : {}) },
      orderBy: [{ isPinned: "desc" }, { publishedAt: "desc" }, { date: "desc" }],
      take: 100,
    });
    return NextResponse.json(notices);
  } catch (error) {
    console.error("GET /api/notices failed", error);
    return NextResponse.json({ error: "Unable to load notices." }, { status: 500 });
  }
}

function slugify(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export async function POST(request: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const payload: unknown = await request.json();
    const input = z.object({
      title: z.string().trim().min(3).max(160),
      summary: z.string().trim().min(3).max(400),
      content: z.string().trim().min(3).max(10000),
      category: z.string().trim().min(2).max(40),
      imageUrl: z.string().url().optional(),
      isPinned: z.boolean().default(false),
    }).safeParse(payload);
    if (!input.success) return NextResponse.json({ error: "Check notice fields." }, { status: 400 });
    const slug = `${slugify(input.data.title)}-${randomUUID().slice(0, 6)}`;
    const notice = await prisma.notice.create({
      data: {
        ...input.data,
        slug,
        description: input.data.summary,
        published: true,
        date: new Date(),
        publishedAt: new Date(),
      },
    });
    return NextResponse.json(notice, { status: 201 });
  } catch (error) {
    console.error("POST /api/notices failed", error);
    return NextResponse.json({ error: "Unable to create notice." }, { status: 500 });
  }
}
