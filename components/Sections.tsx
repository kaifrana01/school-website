"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, ChevronDown, Clock3,
  Lightbulb, MapPin, Search, Sparkles, X,
} from "lucide-react";
import { school } from "@/lib/school";

type Notice = { id: string; title: string; description: string; category: string; date: string };
type GalleryItem = { id: string; title: string; category: string; imageUrl: string; altText: string };
type FAQ = { id: string; question: string; answer: string; category: string };

const heroPhotos = [
  { src: "/school-photos/school-community.jpeg", alt: "Amayra students gathered together on campus" },
  { src: "/school-photos/school-procession-front.webp", alt: "AI-generated illustration depicting students in a school procession" },
  { src: "/school-photos/teacher-guided-learning.jpeg", alt: "A teacher supporting students during an outdoor learning activity" },
  { src: "/school-photos/site-setup-settings.png", alt: "Screenshot of the school's website build and deployment settings" },
  { src: "/school-photos/independence-day-banner-pair.webp", alt: "AI-generated illustration depicting students holding an Amayra Public School Independence Day banner" },
];

function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: string; copy?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <p className={`eyebrow ${light ? "text-amber-300" : ""}`}>{eyebrow}</p>
      <h2 className={`heading-display mt-3 text-3xl font-extrabold leading-tight sm:text-4xl ${light ? "text-white" : ""}`}>{title}</h2>
      {copy && <p className={`mt-4 max-w-xl text-sm leading-7 sm:text-base ${light ? "text-white/65" : "text-slate-500"}`}>{copy}</p>}
    </div>
  );
}

export function Hero() {
  const [heroPhotoIndex, setHeroPhotoIndex] = useState(0);
  const metrics = [["Nursery–8", "Learning pathway"], ["2–14", "Years of age"], ["3", "Learning wings"], ["Since 2021", "A growing school community"]];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setHeroPhotoIndex((current) => (current + 1) % heroPhotos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="absolute inset-0">
        <img src="/school-photos/school-procession-front.webp" alt="" className="h-full w-full object-cover opacity-[.19]" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/45" />
      </div>
      <div className="container-shell relative grid min-h-[620px] items-center gap-10 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white/90 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-amber" /> Nursery to Class 8 · Ages 2–14
          </div>
          <h1 className="mt-7 font-display text-5xl font-extrabold leading-[1.08] tracking-[-.055em] text-white sm:text-6xl lg:text-[4.25rem]">
            Learning begins with joy,<br /><span className="text-amber">grows with every wing.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">A caring learning journey from Nursery through Class 8, grounded in safety, strong foundations and academic curiosity.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/admissions/process" className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-4 text-sm font-extrabold text-navy transition hover:-translate-y-0.5 hover:bg-amber-400">Explore admissions <ArrowUpRight size={17} /></a>
            <a href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10">Book a campus tour <ArrowDownRight size={17} /></a>
          </div>
          <p className="mt-8 text-xs font-semibold tracking-wide text-white/65">Early Years <span className="mx-2 text-amber">·</span> Primary <span className="mx-2 text-amber">·</span> Middle</p>
        </div>
        <div className="relative w-full lg:min-h-[420px]">
          <div className="relative mx-auto h-[240px] w-full max-w-[520px] overflow-hidden rounded-[2rem] border-[6px] border-white/10 shadow-2xl sm:h-[340px] sm:rounded-[2.25rem] sm:border-[8px] lg:absolute lg:right-0 lg:top-1/2 lg:mx-0 lg:h-[430px] lg:w-[86%] lg:-translate-y-1/2 lg:rotate-2">
            {heroPhotos.map((photo, index) => <img key={photo.src} src={photo.src} alt={index === heroPhotoIndex ? photo.alt : ""} aria-hidden={index !== heroPhotoIndex} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === heroPhotoIndex ? "opacity-100" : "opacity-0"}`} />)}
          </div>
          <div className="mt-3 max-w-[260px] rounded-2xl border border-white/15 bg-white p-4 shadow-xl sm:p-5 lg:absolute lg:bottom-8 lg:left-0 lg:mt-0 lg:max-w-[220px]">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber/20 text-amber-700"><Sparkles size={20} /></div>
            <p className="mt-3 font-display text-sm font-extrabold text-navy">A safe, curious start</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">Play, movement and creativity help young learners try new things.</p>
          </div>
          <div className="absolute right-2 top-2 rounded-2xl bg-amber px-3 py-2 text-navy shadow-lg sm:right-3 sm:top-3 sm:px-4 sm:py-3 lg:right-[-8px] lg:top-12">
          <p className="text-[10px] font-extrabold uppercase tracking-wider">Running since</p><p className="font-display text-xl font-black">2021</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 bg-white/[.04]">
        <div className="container-shell grid grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
          {metrics.map(([number, label]) => <div key={label} className="px-4 py-5 text-center sm:py-6"><p className="font-display text-2xl font-extrabold text-white sm:text-3xl">{number}</p><p className="mt-1 text-[10px] font-semibold text-white/55 sm:text-xs">{label}</p></div>)}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const features = [
    { icon: Sparkles, title: "Early exploration", text: "Play, movement and creativity help young children build confidence." },
    { icon: BookOpen, title: "Foundational skills", text: "Literacy and numeracy are developed with patience." },
    { icon: Lightbulb, title: "Critical thinking", text: "Older students ask questions, test ideas and explain their reasoning." },
  ];
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-shell grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <div className="overflow-hidden rounded-[2rem]">
            <img src="/school-photos/courtyard-learning.jpeg" alt="Amayra students learning together in the school courtyard" className="h-[460px] w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 right-4 max-w-[250px] rounded-2xl border border-slate-100 bg-white p-4 shadow-soft sm:p-5">
            <p className="font-display text-2xl font-black text-navy">Every child</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">deserves a place to discover what they can become.</p>
          </div>
        </div>
        <div className="pt-4 lg:pl-5">
          <SectionHeading eyebrow="Our learning approach" title="A thoughtful start for every learner" copy="From joyful exploration to strong foundations and critical thinking, learning grows with each school wing." />
          <div className="mt-7 grid gap-3">
            {features.map(({ icon: Icon, title, text }) => <div key={title} className="flex gap-4 rounded-2xl border border-slate-100 bg-slate-50/75 p-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber/15 text-amber-700"><Icon size={20} /></div><div><h3 className="text-sm font-extrabold text-navy">{title}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{text}</p></div></div>)}
          </div>
          <a href="#academics" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-navy hover:text-amber-700">Get to know our approach <ArrowRight size={16} /></a>
        </div>
      </div>
      <div className="container-shell mt-20 grid gap-5 md:grid-cols-3">
        {[
          { title: "Joyful learning", body: "Make learning engaging and give children room to explore." },
          { title: "Gentle transitions", body: "Support children as they grow from one learning wing to the next." },
          { title: "Care and communication", body: "Help families feel informed and children feel known and encouraged." },
        ].map((item) => <article key={item.title} className="rounded-3xl border border-slate-200 bg-canvas p-6"><p className="text-[10px] font-extrabold uppercase tracking-widest text-amber-700">A family-first approach</p><h3 className="mt-2 font-display text-lg font-extrabold text-navy">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{item.body}</p></article>)}
      </div>
    </section>
  );
}

export function Programs() {
  const programs = [
    { icon: Sparkles, tag: "Early Years", title: "Explore through play", text: "Play, movement and creativity help young learners build confidence and try new things.", color: "bg-amber/15 text-amber-700" },
    { icon: BookOpen, tag: "Primary", title: "Build strong foundations", text: "Patient support for literacy and numeracy gives children a secure base for learning.", color: "bg-blue-100 text-blue-700" },
    { icon: Lightbulb, tag: "Middle", title: "Think with curiosity", text: "Students ask questions, test ideas and explain their reasoning across STEM, languages and more.", color: "bg-violet-100 text-violet-700" },
  ];
  return (
    <section id="programs" className="section-padding bg-canvas">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><SectionHeading eyebrow="Learning in action" title="More ways to wonder, make and grow" copy="Three learning wings support a child's progress from early exploration to academic curiosity." /><a href="/academics/curriculum" className="inline-flex shrink-0 items-center gap-2 pb-1 text-sm font-extrabold text-navy">Explore the learning pathway <ArrowRight size={16} /></a></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map(({ icon: Icon, tag, title, text, color }) => <article key={title} className="group rounded-3xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-amber/50 hover:shadow-soft"><div className="flex items-start justify-between"><div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${color}`}><Icon size={22} /></div><span className="rounded-full bg-slate-50 px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-slate-400">{tag}</span></div><h3 className="mt-5 font-display text-lg font-extrabold text-navy">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p><a href="/academics/curriculum" className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-slate-500 transition group-hover:text-amber-700">Explore this wing <ArrowRight size={14} /></a></article>)}
        </div>
      </div>
    </section>
  );
}

export function Academics() {
  const [activeWing, setActiveWing] = useState("Early Years");
  const wings = [
    { name: "Early Years", icon: Sparkles, focus: "Play, movement and creativity", text: "Young learners build confidence and discover the joy of trying new things." },
    { name: "Primary", icon: BookOpen, focus: "Literacy and numeracy", text: "Patient teaching gives children secure foundations for the years ahead." },
    { name: "Middle", icon: Lightbulb, focus: "Critical thinking", text: "Students ask questions, test ideas and explain their reasoning across STEM, languages and more." },
  ];
  const current = wings.find((wing) => wing.name === activeWing) ?? wings[0];
  const CurrentIcon = current.icon;
  return (
    <section id="academics" className="section-padding bg-white">
      <div className="container-shell">
        <SectionHeading eyebrow="A path for every age" title="Three wings. One learning journey." copy="Amayra supports children from Nursery through Class 8, ages 2 to 14." />
        <div className="mt-9 grid gap-4 md:grid-cols-3">{wings.map(({ name, focus, text, icon: Icon }) => <button key={name} onClick={() => setActiveWing(name)} aria-pressed={activeWing === name} className={`rounded-3xl border p-6 text-left transition hover:-translate-y-1 hover:shadow-soft ${activeWing === name ? "border-amber bg-amber/10" : "border-slate-200 bg-white"}`}><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber/20 text-amber-800"><Icon size={22} /></span><p className="mt-5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">{focus}</p><h3 className="mt-2 font-display text-xl font-extrabold text-navy">{name}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></button>)}</div>
        <div className="mt-6 flex items-center gap-4 rounded-3xl bg-navy p-6 text-white sm:p-8"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-amber"><CurrentIcon size={23} /></span><div><p className="text-[10px] font-extrabold uppercase tracking-widest text-amber">{activeWing}</p><h3 className="mt-1 font-display text-xl font-extrabold">{current.focus}</h3><p className="mt-2 text-sm leading-6 text-white/65">{current.text}</p></div></div>
      </div>
    </section>
  );
}

export function NoticeBoard() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("/api/notices").then(async (response) => {
      if (!response.ok) throw new Error("Notices are temporarily unavailable.");
      setNotices(await response.json() as Notice[]);
    }).catch(() => setError("We couldn’t load notices right now. Please check back soon."));
  }, []);
  return (
    <section id="notices" className="section-padding bg-canvas">
      <div className="container-shell grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
        <div><SectionHeading eyebrow="Stay in the loop" title="Good things are happening here." copy="The latest updates and important dates for our school community." /><a href="#admissions" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-navy">Contact the school office <ArrowRight size={16} /></a><div className="mt-8 hidden overflow-hidden rounded-3xl lg:block"><img src="/school-photos/teacher-guided-learning.jpeg" alt="A teacher supporting students during an outdoor learning activity" className="h-52 w-full object-cover" /></div></div>
        <div className="space-y-3">
          {error && <p role="status" className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{error}</p>}
          {!notices.length && !error && <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Loading the latest notices…</div>}
          {notices.map((notice, index) => <article key={notice.id} className="group flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-amber/60 hover:shadow-sm sm:gap-5"><div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl bg-amber/15 text-amber-800"><span className="text-lg font-black leading-5">{new Date(notice.date).getDate()}</span><span className="mt-1 text-[9px] font-extrabold uppercase">{new Date(notice.date).toLocaleString("en", { month: "short" })}</span></div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="text-[9px] font-extrabold uppercase tracking-wider text-amber-700">{notice.category}</span>{index === 0 && <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-700">Latest</span>}</div><h3 className="mt-1.5 font-display text-base font-extrabold text-navy">{notice.title}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{notice.description}</p></div><ArrowUpRight className="mt-1 shrink-0 text-slate-300 transition group-hover:text-amber-600" size={18} /></article>)}
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const query = category === "All" ? "" : `?category=${encodeURIComponent(category)}`;
    fetch(`/api/gallery${query}`).then(async (response) => {
      if (!response.ok) throw new Error("Gallery unavailable");
      setItems(await response.json() as GalleryItem[]);
      setError("");
    }).catch(() => setError("The gallery is temporarily unavailable."));
  }, [category]);
  useEffect(() => {
    if (!selected) return;
    function onKey(event: KeyboardEvent) { if (event.key === "Escape") setSelected(null); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);
  const categories = ["All", "Early Years", "Primary", "Middle", "Campus", "Events", "Illustrations"];
  const featuredItem = items.find((item) => item.id === "seed-our-school-community");
  const galleryItems = featuredItem ? [featuredItem, ...items.filter((item) => item.id !== featuredItem.id)] : items;
  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><SectionHeading eyebrow="A glimpse of school life" title="Moments that make us, us." copy="A little look at the friendships, discoveries and everyday moments that fill our campus." /><div className="flex flex-wrap gap-2">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-xs font-bold transition ${category === item ? "bg-navy text-white" : "border border-slate-200 text-slate-600 hover:border-amber"}`}>{item}</button>)}</div></div>
        {error && <p role="status" className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">{error}</p>}
        {!items.length && !error && <p className="mt-8 rounded-2xl border border-slate-200 bg-canvas p-6 text-sm text-slate-500">Loading campus moments…</p>}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {galleryItems.slice(0, 8).map((item, index) => <button key={item.id} onClick={() => setSelected(item)} className={`group relative overflow-hidden rounded-2xl bg-slate-100 text-left ${index === 0 ? "col-span-2 row-span-2 min-h-[260px] sm:min-h-[450px]" : "min-h-[170px] sm:min-h-[215px]"}`} aria-label={`View ${item.title}`}>
            <img src={item.imageUrl} alt={item.altText} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent opacity-90" /><div className="absolute bottom-0 p-4 text-white sm:p-5"><p className="text-[9px] font-bold uppercase tracking-widest text-white/70">{item.category}</p><p className="mt-1 font-display text-sm font-extrabold sm:text-base">{item.title}</p></div>
          </button>)}
        </div>
        <div className="mt-7 flex justify-end"><a href="/campus-life/gallery" className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-extrabold text-navy transition hover:border-amber hover:bg-amber/10">Explore the full gallery <ArrowRight size={16} /></a></div>
      </div>
      {selected && <div role="dialog" aria-modal="true" aria-label={selected.title} className="fixed inset-0 z-[90] flex items-center justify-center bg-navy/90 p-4" onClick={() => setSelected(null)}><button onClick={() => setSelected(null)} aria-label="Close image" className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"><X size={22} /></button><div className="max-h-[85vh] max-w-5xl" onClick={(event) => event.stopPropagation()}><img src={selected.imageUrl} alt={selected.altText} className="max-h-[78vh] max-w-full rounded-2xl object-contain" /><p className="mt-3 text-center text-sm font-bold text-white">{selected.title}</p></div></div>}
    </section>
  );
}

export function FAQSection() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => { fetch("/api/faqs").then((response) => response.ok ? response.json() : []).then((data: FAQ[]) => setFaqs(data)).catch(() => setFaqs([])); }, []);
  const filtered = useMemo(() => faqs.filter((faq) => `${faq.question} ${faq.answer}`.toLowerCase().includes(query.toLowerCase())), [faqs, query]);
  return (
    <section className="section-padding bg-canvas">
      <div className="container-shell grid gap-10 lg:grid-cols-[.72fr_1.28fr]">
        <div><SectionHeading eyebrow="Questions, answered" title="The details parents ask about." copy="Start here for practical information. If you have another question, our team is happy to help." /><label className="relative mt-6 block"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} className="field pl-11" placeholder="Search parent FAQs" aria-label="Search FAQs" /></label><a href="#admissions" className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-navy">Ask a question <ArrowRight size={16} /></a></div>
        <div className="space-y-3">{filtered.map((faq) => <article key={faq.id} className="rounded-2xl border border-slate-200 bg-white"><button onClick={() => setActive(active === faq.id ? null : faq.id)} aria-expanded={active === faq.id} className="flex w-full items-center justify-between gap-4 p-5 text-left"><span className="font-display text-sm font-extrabold text-navy">{faq.question}</span><ChevronDown size={18} className={`shrink-0 text-slate-400 transition ${active === faq.id ? "rotate-180" : ""}`} /></button>{active === faq.id && <p className="px-5 pb-5 text-sm leading-6 text-slate-500">{faq.answer}</p>}</article>)}{faqs.length > 0 && !filtered.length && <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500">No FAQs match your search. Please try a different term.</p>}{!faqs.length && <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500">FAQs are loading. If you need help now, please use the enquiry form.</p>}</div>
      </div>
    </section>
  );
}

export function CampusAndContact() {
  return (
    <section className="bg-white pb-20">
      <div className="container-shell grid gap-4 overflow-hidden rounded-[2rem] border border-slate-200 bg-canvas p-5 sm:p-8 lg:grid-cols-[1fr_.95fr]">
        <div className="flex flex-col justify-center py-4 sm:p-4"><p className="eyebrow">Come say hello</p><h2 className="heading-display mt-3 text-3xl font-extrabold">Book a campus tour.</h2><p className="mt-4 max-w-md text-sm leading-6 text-slate-500">Talk with our admissions team about enrollment, transfers or a campus visit.</p><div className="mt-6 flex items-start gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber/15 text-amber-700"><MapPin size={19} /></div><div><p className="text-sm font-extrabold text-navy">Visit our campus</p><p className="mt-1 text-xs leading-5 text-slate-500">{school.address}</p></div></div><div className="mt-5 flex items-start gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber/15 text-amber-700"><Clock3 size={19} /></div><div><p className="text-sm font-extrabold text-navy">Office hours</p><p className="mt-1 text-xs text-slate-500">{school.officeHours}</p></div></div><div className="mt-6 flex flex-wrap gap-3"><a href={`tel:${school.phone}`} className="rounded-full bg-navy px-5 py-3 text-xs font-extrabold text-white">Call {school.phoneDisplay}</a><a href={`mailto:${school.email}`} className="rounded-full border border-slate-300 px-5 py-3 text-xs font-extrabold text-navy">{school.email}</a></div></div>
        <iframe title="Map to Amayra Public School in Masavi, Shamli" src="https://maps.google.com/maps?q=Village%20Masavi%2C%20O.P.%20Thana%20Bhawan%2C%20Shamli&t=&z=12&ie=UTF8&iwloc=&output=embed" className="min-h-[280px] w-full rounded-3xl border-0 sm:min-h-[360px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  );
}

export function AdmissionsBanner() {
  return <section className="bg-amber py-14"><div className="container-shell flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><p className="text-xs font-extrabold uppercase tracking-[.15em] text-navy/60">Your next chapter starts here</p><h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Let’s make room for wonder.</h2></div><a href="#admissions" className="inline-flex w-fit items-center gap-2 rounded-full bg-navy px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#173c68]">Enquire about admission <ArrowRight size={17} /></a></div></section>;
}
