import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const notices = [
    {
      title: "Admissions at Amayra Public School",
      summary: "Families can enquire for Nursery to Class 8, ages 2–14.",
      content: "The admission process begins with a campus tour, followed by an enquiry form, a family meeting with the school team, and completion of the requested documents and registration. Contact the admissions office for current availability and fee details.",
      description: "Families can enquire for Nursery to Class 8, ages 2–14. Contact the school team to get started.",
      category: "Admissions",
      date: new Date(),
      isPinned: true,
    },
    {
      title: "Book a campus tour",
      summary: "Meet our team and explore the school during the school term.",
      content: "Families can arrange a campus walkthrough at a time that suits them during the school term. Contact the school by phone or email to plan a visit.",
      description: "Meet our team and explore the school during the school term. Contact us to arrange a visit.",
      category: "Campus",
      date: new Date(Date.now() + 7 * 86400000),
    },
    {
      title: "Three learning wings",
      summary: "Early Years, Primary and Middle support a connected learning journey.",
      content: "Amayra Public School welcomes children from Nursery through Class 8. Learning grows from play-based exploration to foundational literacy and numeracy, then to critical thinking across STEM, languages and more.",
      description: "Early Years, Primary and Middle support a connected learning journey from Nursery through Class 8.",
      category: "Learning",
      date: new Date(Date.now() + 14 * 86400000),
    },
  ];

  const gallery = [
    ["Our school community", "Campus", "/school-photos/school-community.jpeg", "Students gathered together on the school campus"],
    ["AI illustration: students in procession", "Illustrations", "/school-photos/school-procession-front.webp", "AI-generated illustration depicting students walking in a procession while carrying Indian flags"],
    ["AI illustration: parade through the community", "Illustrations", "/school-photos/school-procession-parade.webp", "AI-generated illustration depicting students walking through a neighborhood during a school procession"],
    ["A welcoming school office", "Campus", "/school-photos/school-office.jpeg", "The reception area at Amayra Public School"],
    ["AI illustration: procession along the route", "Illustrations", "/school-photos/school-procession-community.webp", "AI-generated illustration depicting a school procession along a neighborhood route"],
    ["Learning outdoors", "Primary", "/school-photos/outdoor-assessment.jpeg", "Students working on an outdoor learning activity"],
    ["AI illustration: school flag procession", "Illustrations", "/school-photos/school-procession-lineup.webp", "AI-generated illustration depicting students following a decorated school vehicle during a flag procession"],
    ["Focused courtyard learning", "Early Years", "/school-photos/courtyard-learning.jpeg", "Students focused on their work in the school courtyard"],
    ["Recognising achievement", "Campus", "/school-photos/school-recognition.jpeg", "A recognition plaque presented to Amayra Public School"],
    ["Guided learning", "Early Years", "/school-photos/teacher-guided-learning.jpeg", "A teacher supporting students during an outdoor lesson"],
    ["AI illustration: Independence Day banner", "Illustrations", "/school-photos/independence-day-banner-pair.webp", "AI-generated illustration depicting two students holding an Amayra Public School Independence Day banner"],
    ["Annual Day award", "Campus", "/school-photos/annual-day-award.jpeg", "An award presented at Amayra Public School Annual Day"],
    ["Celebrating school milestones", "Campus", "/school-photos/annual-day-recognition.jpeg", "A recognition plaque celebrating an Amayra Public School milestone"],
    ["Independence Day salute", "Events", "/school-photos/independence-day-salute.jpeg", "A student saluting during an Amayra Public School celebration"],
    ["Student hosts on stage", "Events", "/school-photos/student-hosts-on-stage.jpeg", "Students hosting a school event on stage"],
    ["Independence Day stage performance", "Events", "/school-photos/independence-day-stage-performance.jpeg", "A student performing on stage during an Independence Day celebration"],
    ["Cultural dance performance", "Events", "/school-photos/cultural-dance-performance.jpeg", "Students performing a cultural dance at a school celebration"],
    ["Student stage presentation", "Events", "/school-photos/student-stage-presentation.jpeg", "Students presenting a scene during a school event"],
    ["School celebration group", "Events", "/school-photos/school-event-group.jpeg", "Students and school staff gathered after a school celebration"],
    ["Student achievement celebration", "Events", "/school-photos/student-achievement-celebration.jpeg", "Students celebrating achievements with certificates and trophies"],
    ["Student event speech", "Events", "/school-photos/student-event-speech.jpeg", "A student speaking at the school event podium"],
    ["Young achiever recognition", "Events", "/school-photos/young-achiever-recognition.jpeg", "A young student receiving recognition with family members"],
    ["Student dance in blue", "Events", "/school-photos/student-dance-blue-costume.jpeg", "A student performing a dance in a blue costume"],
    ["Student cultural performance", "Events", "/school-photos/student-cultural-performance.jpeg", "A student performing in a school cultural program"],
    ["Students with certificates", "Events", "/school-photos/student-certificates-group.jpeg", "Students and staff celebrating student achievements"],
    ["Independence Day audience", "Events", "/school-photos/independence-day-audience.jpeg", "Students gathered with flags for an Independence Day program"],
    ["School celebration assembly", "Events", "/school-photos/school-celebration-assembly.jpeg", "Students and families gathered at a school celebration"],
  ];

  const faqs = [
    ["Which classes are offered?", "Amayra Public School welcomes children from Nursery through Class 8, for ages 2 to 14. Contact admissions for current class availability.", "Admissions"],
    ["When did the school open?", "Amayra Public School has been running since 2021.", "About Amayra"],
    ["What are the three learning wings?", "The pathway is organised into Early Years, Primary and Middle. Early Years is play-based, Primary develops literacy and numeracy, and Middle encourages critical thinking.", "Learning"],
    ["What is the admission process?", "Book a campus tour, submit the form with your child's details and age/class, meet with the school team, then complete the requested documents and registration.", "Admissions"],
    ["How do I book a campus tour?", "Call +91 9821235034 or email amayrapublicschool@gmail.com to arrange a campus walkthrough during the school term.", "Campus"],
    ["What are the office hours?", "The admissions office and front desk are open Monday to Saturday, 8:30 AM to 3:30 PM. These are office hours, not student-day timings.", "Contact"],
    ["Where is the school?", "Amayra Public School is at House No. 190, Village Masavi, Post Office Thanabhawan, Uttar Pradesh 247777.", "Contact"],
    ["How can I ask about fees or availability?", "Contact the admissions office for current fee details and class-wise availability. The school team will guide you.", "Admissions"],
    ["Where can I ask about uniform or transport?", "Contact the school office for current uniform details and to confirm whether transport is available for your locality.", "Family information"],
  ];

  await prisma.notice.deleteMany({
    where: {
      OR: [
        { id: { startsWith: "seed-notice-" } },
        { slug: { in: ["welcome-to-the-new-academic-session", "parent-teacher-meeting", "inter-house-sports-registrations"] } },
      ],
    },
  });
  await prisma.galleryItem.deleteMany({ where: { id: { startsWith: "seed-" } } });
  await prisma.fAQ.deleteMany({ where: { id: { startsWith: "seed-" } } });
  await prisma.faculty.deleteMany({ where: { id: { startsWith: "seed-faculty-" } } });

  for (const notice of notices) {
    const slug = notice.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const id = `seed-notice-${slug}`;
    await prisma.notice.upsert({
      where: { slug },
      update: { ...notice, id, slug, publishedAt: notice.date },
      create: { ...notice, id, slug, publishedAt: notice.date },
    });
  }

  for (const [title, category, imageUrl, altText] of gallery) {
    const id = `seed-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    await prisma.galleryItem.upsert({
      where: { id },
      update: { title, category, altText, imageUrl },
      create: { id, title, category, altText, imageUrl },
    });
  }

  for (const [index, [question, answer, category]] of faqs.entries()) {
    const id = `seed-${category.toLowerCase()}-${question.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    await prisma.fAQ.upsert({
      where: { id },
      update: { question, answer, category, order: index },
      create: { id, question, answer, category, order: index },
    });
  }

  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    await prisma.adminUser.upsert({
      where: { email },
      update: { passwordHash: await bcrypt.hash(password, 12) },
      create: { email, passwordHash: await bcrypt.hash(password, 12) },
    });
  } else {
    console.warn("ADMIN_EMAIL / ADMIN_PASSWORD not set; skipped admin account seeding.");
  }

  console.log("Seed complete.");
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
