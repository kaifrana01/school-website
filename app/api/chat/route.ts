import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { school, schoolRules } from "@/lib/school";

const requestSchema = z.object({
  sessionId: z.string().uuid(),
  message: z.string().trim().min(1).max(1000),
});

function leadIntent(message: string) {
  return /\b(fee|fees|tuition|seat|seats|availability|available|callback|call me|contact me|speak to|talk to|phone me)\b/i.test(message);
}

function extractPhone(text: string) {
  return text.match(/(?:\+?91[\s-]?)?[6-9]\d{9}\b/)?.[0] ?? null;
}

function extractClass(text: string) {
  return text.match(/\b(nursery|lkg|ukg|class\s*[1-8]|grade\s*[1-8])\b/i)?.[0] ?? null;
}

function extractName(text: string) {
  const match = text.match(/(?:my name is|i am|i'm|name is)\s+([A-Za-z][A-Za-z .'-]{1,60})/i);
  return match?.[1]?.trim().replace(/[,.!?]+$/, "") ?? null;
}

function plainName(text: string) {
  const value = text.trim().replace(/[,.!?]+$/, "");
  if (value.length < 2 || value.length > 80 || /\d|@|https?:\/\//i.test(value)) return null;
  return /^[A-Za-z][A-Za-z .'-]+$/.test(value) ? value : null;
}

function messageHistory(value: unknown): Array<{ role: "user" | "assistant"; content: string }> {
  let decoded = value;
  if (typeof value === "string") {
    try {
      decoded = JSON.parse(value) as unknown;
    } catch {
      return [];
    }
  }
  if (!Array.isArray(decoded)) return [];
  return decoded.filter(
    (item): item is { role: "user" | "assistant"; content: string } =>
      typeof item === "object" && item !== null &&
      "role" in item && (item.role === "user" || item.role === "assistant") &&
      "content" in item && typeof item.content === "string",
  );
}

function leadPrompt(session: { leadName: string | null; childClass: string | null; phone: string | null }) {
  if (!session.leadName) return "I can have our admissions team follow up. What name should I share with them?";
  if (!session.childClass) return `Thanks, ${session.leadName}. Which class is your child interested in?`;
  if (!session.phone) return `Got it — ${session.childClass}. What phone number can the school team reach you on?`;
  return null;
}

function relevantGuide(message: string) {
  if (/\b(contact|email|phone|address|visit|tour)\b/i.test(message)) return "\n\n[Contact the school](/contact)";
  if (/\b(timing|time|hour|office hours|schedule)\b/i.test(message)) return "\n\n[See office hours](/academics/timings)";
  if (/\b(admission|apply|application|enrol|enroll|fee|seat)\b/i.test(message)) return "\n\n[See the admission steps](/admissions/process)";
  if (/\b(classes?|grades?|age|nursery|lkg|ukg|wings?|curriculum|early years|primary|middle|stem|learning)\b/i.test(message)) return "\n\n[Explore the learning pathway](/academics/curriculum)";
  return "";
}

function offlineAnswer(message: string) {
  if (/\b(open(?:ed|ing)?|opening year|established|founded|started|since when|running since)\b/i.test(message)) return `Amayra Public School has been running since ${school.openingYear}.`;
  if (/\b(classes?|grades?|age|nursery|lkg|ukg|wings?|curriculum)\b/i.test(message)) return `Amayra Public School welcomes children from ${school.grades}, for ages ${school.ages}. The three learning wings are Early Years, Primary and Middle.`;
  if (/\b(timing|time|hour|schedule)\b/i.test(message)) return `Office hours are ${school.officeHours}. These are office hours; please contact the school for student-day timings.`;
  if (/\b(attendance|absen|leave|ptm|parent.?teacher|uniform)\b/i.test(message)) return `Please contact the school office for current ${/\b(uniform)\b/i.test(message) ? "uniform" : "attendance or school routine"} information.`;
  if (/\b(transport|bus|route)\b/i.test(message)) return `Please contact the school to confirm whether transport is available for your locality and to ask about current arrangements.`;
  if (/\b(admission|apply|application|enrol|enroll)\b/i.test(message)) return "The admission steps are: book a campus tour, submit the form with your child's details and age/class, meet with the school team, then complete the requested documents and registration. The school team can confirm current availability and fees.";
  if (/\b(early years|play|creativity)\b/i.test(message)) return "Early Years learning is play-based and includes movement and creativity to help children build confidence and try new things.";
  if (/\b(primary|literacy|numeracy|foundations)\b/i.test(message)) return "Primary learning builds foundational literacy and numeracy with patience, giving children a secure base for the years ahead.";
  if (/\b(middle|stem|language|critical thinking|question|test ideas)\b/i.test(message)) return "The Middle wing encourages students to ask questions, test ideas and explain their reasoning across STEM, languages and more.";
  if (/\b(contact|email|phone|address|visit|tour|office)\b/i.test(message)) return `You can reach Amayra Public School at ${school.email} or ${school.phoneDisplay}. The campus is at ${school.address}. Office hours are ${school.officeHours}.`;
  return "I can help with classes, the three learning wings, admissions and office contact details. For current fees, availability or policies, please contact the school team.";
}

export async function POST(request: NextRequest) {
  try {
    const payload: unknown = await request.json();
    const parsed = requestSchema.safeParse(payload);
    if (!parsed.success) return NextResponse.json({ error: "Please send a valid chat message." }, { status: 400 });
    const { sessionId, message } = parsed.data;

    let session = await prisma.chatLeadSession.upsert({
      where: { id: sessionId },
      update: {},
      create: { id: sessionId, messages: "[]" },
    });

    if (session.enquiryId) {
      return NextResponse.json({ reply: "Thanks — our admissions team has your details and will get in touch.", leadCaptured: true });
    }

    const history = messageHistory(session.messages);
    const lastAssistant = [...history].reverse().find((item) => item.role === "assistant")?.content.toLowerCase() ?? "";
    const collectingLead = leadIntent(message) ||
      Boolean(session.leadName || session.childClass || session.phone) ||
      /what name|which class|what phone number/.test(lastAssistant);

    if (collectingLead) {
      const updates = {
        leadName: session.leadName ?? extractName(message) ?? (/what name/.test(lastAssistant) ? plainName(message) : null),
        childClass: session.childClass ?? extractClass(message) ?? (/which class/.test(lastAssistant) ? plainName(message) : null),
        phone: session.phone ?? extractPhone(message),
      };
      session = await prisma.chatLeadSession.update({ where: { id: sessionId }, data: updates });

      if (session.leadName && session.childClass && session.phone) {
      const enquiry = await prisma.admissionEnquiry.create({
        data: {
          studentName: session.leadName,
          parentName: session.leadName,
          phone: session.phone,
          targetClass: session.childClass,
          address: "Collected via AI parent assistant",
          question: message,
          source: "AI_CHATBOT",
        },
      });
        await prisma.chatLeadSession.update({
          where: { id: sessionId },
          data: {
            enquiryId: enquiry.id,
            messages: JSON.stringify([...history, { role: "user", content: message }, { role: "assistant", content: "Thank you — I’ve passed your details to our admissions team. They’ll contact you soon." }].slice(-10)),
          },
        });
      return NextResponse.json({ reply: "Thank you — I’ve passed your details to our admissions team. They’ll contact you soon.", leadCaptured: true });
      }

      const followUp = leadPrompt(session);
      if (followUp) {
        await prisma.chatLeadSession.update({
          where: { id: sessionId },
          data: { messages: JSON.stringify([...history, { role: "user", content: message }, { role: "assistant", content: followUp }].slice(-10)) },
        });
        return NextResponse.json({ reply: followUp, leadCaptured: false });
      }
    }

    const safeHistory = history.slice(-8);
    if (!process.env.OPENAI_API_KEY) {
      const reply = `${offlineAnswer(message)}${relevantGuide(message)}`;
      await prisma.chatLeadSession.update({
        where: { id: sessionId },
        data: { messages: JSON.stringify([...safeHistory, { role: "user", content: message }, { role: "assistant", content: reply }].slice(-10)) },
      });
      return NextResponse.json({ reply, leadCaptured: false });
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        { role: "system", content: `You are the school parent assistant. Answer clearly and briefly using only the verified facts below. If you do not know a fact, say so and direct the parent to the school office. Never make up fees, seat availability, routes, or policies. If they ask about these, invite them to share their name, child's class and phone number.\n\n${schoolRules}` },
        ...safeHistory,
        { role: "user", content: message },
      ],
    });
    const answer = completion.choices[0]?.message.content?.trim() || "I’m sorry, I couldn’t prepare an answer. Please try again or contact the school office.";
    const reply = `${answer}${relevantGuide(message)}`;
    await prisma.chatLeadSession.update({
      where: { id: sessionId },
      data: { messages: JSON.stringify([...safeHistory, { role: "user", content: message }, { role: "assistant", content: reply }].slice(-10)) },
    });
    return NextResponse.json({ reply, leadCaptured: false });
  } catch (error) {
    console.error("POST /api/chat failed", error);
    return NextResponse.json({ error: "The assistant is unavailable right now. Please try again." }, { status: 500 });
  }
}
