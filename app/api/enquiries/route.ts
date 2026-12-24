import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const enquirySchema = z.object({
  studentName: z.string().trim().min(2).max(100),
  parentName: z.string().trim().min(2).max(100),
  mobile: z.string().trim().regex(/^[+]?[\d\s()-]{8,20}$/),
  classApplied: z.string().trim().min(1).max(30),
  address: z.string().trim().min(5).max(300),
  question: z.string().trim().max(1000).optional().default(""),
  website: z.string().max(0).optional().default(""),
});

export async function GET() {
  try {
    if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const enquiries = await prisma.admissionEnquiry.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
    return NextResponse.json(enquiries);
  } catch (error) {
    console.error("GET /api/enquiries failed", error);
    return NextResponse.json({ error: "Unable to load enquiries." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload: unknown = await request.json();
    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) return NextResponse.json({ error: "Please review the form fields and try again." }, { status: 400 });
    const { website, mobile, classApplied, ...data } = parsed.data;
    if (website) return NextResponse.json({ ok: true });
    const enquiry = await prisma.admissionEnquiry.create({
      data: { ...data, phone: mobile, targetClass: classApplied, source: "WEBSITE" },
    });
    return NextResponse.json({ ok: true, id: enquiry.id }, { status: 201 });
  } catch (error) {
    console.error("POST /api/enquiries failed", error);
    return NextResponse.json({ error: "Unable to submit your enquiry right now." }, { status: 500 });
  }
}
