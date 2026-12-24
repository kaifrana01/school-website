import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const category = request.nextUrl.searchParams.get("category");
    const items = await prisma.galleryItem.findMany({
      where: { published: true, ...(category && category !== "All" ? { category } : {}) },
      orderBy: { createdAt: "desc" },
      take: 40,
    });
    return NextResponse.json(items);
  } catch (error) {
    console.error("GET /api/gallery failed", error);
    return NextResponse.json({ error: "Unable to load gallery." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const payload: unknown = await request.json();
    const input = z.object({
      title: z.string().trim().min(2).max(120),
      category: z.string().trim().min(2).max(60),
      imageUrl: z.string().url(),
      altText: z.string().trim().min(4).max(240),
    }).safeParse(payload);
    if (!input.success) return NextResponse.json({ error: "Check gallery item fields." }, { status: 400 });
    const item = await prisma.galleryItem.create({ data: input.data });
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error("POST /api/gallery failed", error);
    return NextResponse.json({ error: "Unable to save gallery item." }, { status: 500 });
  }
}
