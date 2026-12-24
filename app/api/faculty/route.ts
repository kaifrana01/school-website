import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const faculty = await prisma.faculty.findMany({ orderBy: [{ department: "asc" }, { name: "asc" }] });
    return NextResponse.json(faculty);
  } catch (error) {
    console.error("GET /api/faculty failed", error);
    return NextResponse.json({ error: "Unable to load faculty." }, { status: 500 });
  }
}
