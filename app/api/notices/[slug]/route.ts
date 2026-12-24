import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(_request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await context.params;
    const notice = await prisma.notice.findFirst({ where: { slug, published: true } });
    if (!notice) return NextResponse.json({ error: "Notice not found." }, { status: 404 });
    return NextResponse.json(notice);
  } catch (error) {
    console.error("GET /api/notices/[slug] failed", error);
    return NextResponse.json({ error: "Unable to load notice." }, { status: 500 });
  }
}
