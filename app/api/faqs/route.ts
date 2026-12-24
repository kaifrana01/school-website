import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const faqs = await prisma.fAQ.findMany({ where: { published: true }, orderBy: [{ order: "asc" }, { createdAt: "asc" }] });
    return NextResponse.json(faqs);
  } catch (error) {
    console.error("GET /api/faqs failed", error);
    return NextResponse.json({ error: "Unable to load FAQs." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const payload: unknown = await request.json();
    const input = z.object({
      question: z.string().trim().min(5).max(240),
      answer: z.string().trim().min(5).max(2000),
      category: z.string().trim().min(2).max(40),
      order: z.number().int().min(0).default(0),
    }).safeParse(payload);
    if (!input.success) return NextResponse.json({ error: "Check FAQ fields." }, { status: 400 });
    const faq = await prisma.fAQ.create({ data: input.data });
    return NextResponse.json(faq, { status: 201 });
  } catch (error) {
    console.error("POST /api/faqs failed", error);
    return NextResponse.json({ error: "Unable to save FAQ." }, { status: 500 });
  }
}
