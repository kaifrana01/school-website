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
    ["Annual Day entrance celebration", "Campus", "/school-photos/news-photo-01.jpg", "Amayra Public School students and staff at the Annual Day 2026 entrance celebration"],
    ["Annual Day podium", "Events", "/school-photos/news-photo-02.jpg", "An Amayra Public School Annual Day 2026 podium moment"],
    ["Annual Day group celebration", "Campus", "/school-photos/news-photo-03.jpg", "Amayra Public School students and staff at the Annual Day 2026 celebration"],
    ["Annual Day stage celebration", "Events", "/school-photos/news-photo-04.jpg", "Children performing during the Amayra Public School Annual Day 2026 celebration"],
    ["Annual Day school team", "Campus", "/school-photos/news-photo-05.jpg", "Amayra Public School team members at the Annual Day 2026 celebration"],
    ["Annual Day award presentation", "Events", "/school-photos/news-photo-06.jpg", "An award presentation during the Amayra Public School Annual Day 2026 celebration"],
    ["Annual Day recognition", "Events", "/school-photos/news-photo-07.jpg", "A recognition moment during the Amayra Public School Annual Day 2026 celebration"],
    ["Annual Day award moment", "Events", "/school-photos/news-photo-08.jpg", "An award moment during the Amayra Public School Annual Day 2026 celebration"],
    ["Annual Day stage group", "Events", "/school-photos/news-photo-09.jpg", "Amayra Public School students and staff on stage at Annual Day 2026"],
    ["Annual Day stage photo", "Events", "/school-photos/news-photo-10.jpg", "Amayra Public School students and staff on stage at Annual Day 2026"],
    ["Annual Day award ceremony", "Events", "/school-photos/news-photo-11.jpg", "An award ceremony at the Amayra Public School Annual Day 2026 celebration"],
    ["Annual Day celebration group", "Campus", "/school-photos/news-photo-12.jpg", "Amayra Public School students and staff at the Annual Day 2026 celebration"],
    ["Annual Day school group", "Campus", "/school-photos/news-photo-13.jpg", "Amayra Public School students and staff at the Annual Day 2026 celebration"],
    ["Annual Day community photo", "Campus", "/school-photos/news-photo-14.jpg", "Amayra Public School students and staff at the Annual Day 2026 celebration"],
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
