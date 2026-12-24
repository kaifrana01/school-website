"use client";

import { FormEvent, Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Bus, CalendarDays, Check, ChevronDown, Clock3,
  GraduationCap, Mail, MapPin, Phone, Search, X,
} from "lucide-react";
import AdmissionForm from "@/components/AdmissionForm";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { school } from "@/lib/school";

type FAQ = { id: string; question: string; answer: string; category: string };
type GalleryItem = { id: string; title: string; category: string; imageUrl: string; altText?: string };
type Notice = { id: string; slug: string; title: string; summary: string; content: string; description: string; category: string; imageUrl?: string | null; isPinned: boolean; publishedAt?: string | null; date: string };

function useRemoteList<T>(url: string, fallbackMessage: string) {
  const [items, setItems] = useState<T[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    fetch(url).then(async (response) => {
      if (!response.ok) throw new Error(fallbackMessage);
      const result = await response.json() as T[];
      if (active) { setItems(result); setError(""); }
    }).catch(() => { if (active) setError(fallbackMessage); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [url, fallbackMessage]);
  return { items, error, loading };
}

export function FacultyDirectory() {
  return (
    <>
      <PageHeader section="Academics" title="A learning approach for every wing" subtitle="Play-based exploration, foundational learning and critical thinking support the Nursery to Class 8 pathway." breadcrumbs={["Academics", "Teaching approach"]} image="https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=1400&q=85" />
      <main className="section-padding bg-white"><div className="container-shell grid gap-5 md:grid-cols-3">
        {[
          ["Early Years", "Play, movement and creativity help young learners build confidence and try new things."],
          ["Primary", "Literacy and numeracy are taught with patience to give children a secure foundation."],
          ["Middle", "Older learners ask questions, test ideas and explain their reasoning across STEM, languages and more."],
        ].map(([wing, description], index) => <Reveal key={wing} delay={index * .05}><article className="h-full rounded-3xl border border-slate-200 bg-canvas p-6"><p className="eyebrow">Learning wing</p><h2 className="mt-2 font-display text-xl font-extrabold text-navy">{wing}</h2><p className="mt-3 text-sm leading-7 text-slate-500">{description}</p></article></Reveal>)}
      </div><div className="container-shell mt-8"><a href="/contact" className="inline-flex items-center gap-2 text-sm font-extrabold text-navy">Ask our team about learning at Amayra <ArrowRight size={16} /></a></div></main>
    </>
  );
}

export function TimingsPage() {
  return (
    <>
      <PageHeader section="Contact" title="Office hours" subtitle="The front desk and admissions office are available during the hours below." breadcrumbs={["Contact", "Office hours"]} image="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1400&q=85" />
      <main className="section-padding bg-white"><div className="container-shell">
        <Reveal><article className="max-w-2xl rounded-3xl border border-slate-200 bg-canvas p-7 sm:p-9"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber/20 text-amber-800"><Clock3 size={22} /></span><h2 className="mt-5 font-display text-2xl font-extrabold text-navy">Monday to Saturday</h2><p className="mt-2 text-lg font-semibold text-slate-600">8:30 AM to 3:30 PM</p><p className="mt-4 text-sm leading-6 text-slate-500">These are office hours. Please contact the school to confirm student-day timings and any schedule changes.</p><a href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-navy">Contact the school <ArrowRight size={15} /></a></article></Reveal>
      </div></main>
    </>
  );
}

export function FAQDirectory() {
  const { items, error, loading } = useRemoteList<FAQ>("/api/faqs", "FAQs are temporarily unavailable.");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const categories = useMemo(() => ["All", ...new Set(items.map((item) => item.category))], [items]);
  const filtered = items.filter((item) => (category === "All" || item.category === category) && `${item.question} ${item.answer}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <>
      <PageHeader section="Admissions" title="Questions parents often ask" subtitle="Search school information by topic, or ask us directly if you need more help." breadcrumbs={["Admissions", "Parent FAQs"]} image="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1400&q=85" />
      <main className="section-padding bg-white"><div className="container-shell">
        <div className="mx-auto max-w-3xl text-center"><p className="eyebrow">Parent help desk</p><h2 className="heading-display mt-2 text-3xl font-extrabold">Find the answer you need</h2></div>
        <div className="mx-auto mt-7 flex max-w-3xl flex-col gap-3 sm:flex-row"><label className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search parent FAQs" className="field pl-11" placeholder="Search admissions, learning, office hours…" /></label><select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter FAQs by category" className="field sm:w-52">{categories.map((item) => <option key={item}>{item}</option>)}</select></div>
        {error && <p role="status" className="mx-auto mt-5 max-w-3xl rounded-xl bg-amber-50 p-4 text-sm text-amber-800">{error}</p>}
        <div className="mx-auto mt-6 max-w-3xl space-y-3">{filtered.map((item, index) => <Reveal key={item.id} delay={index * .025}><article className="rounded-2xl border border-slate-200 bg-canvas"><button onClick={() => setExpanded(expanded === item.id ? null : item.id)} aria-expanded={expanded === item.id} className="flex w-full items-center justify-between gap-4 p-5 text-left"><span><span className="mb-1 block text-[9px] font-extrabold uppercase tracking-widest text-amber-700">{item.category}</span><span className="font-display text-sm font-extrabold text-navy">{item.question}</span></span><ChevronDown size={18} className={`shrink-0 text-slate-400 transition ${expanded === item.id ? "rotate-180" : ""}`} /></button>{expanded === item.id && <p className="border-t border-slate-200 px-5 py-4 text-sm leading-7 text-slate-600">{item.answer}</p>}</article></Reveal>)}
          {loading && <p className="p-5 text-center text-sm text-slate-500">Loading FAQs…</p>}
          {!loading && !error && filtered.length === 0 && <p className="rounded-2xl border border-slate-200 p-6 text-center text-sm text-slate-500">No answers found. Try another search or contact the school.</p>}
        </div>
      </div></main>
    </>
  );
}

export function GalleryDirectory() {
  const categories = ["All", "Early Years", "Primary", "Middle", "Campus", "Events", "Illustrations"];
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const url = `/api/gallery${category === "All" ? "" : `?category=${encodeURIComponent(category)}`}`;
  const { items, error, loading } = useRemoteList<GalleryItem>(url, "The photo gallery is temporarily unavailable.");
  useEffect(() => {
    if (!selected) return;
    function onKey(event: KeyboardEvent) { if (event.key === "Escape") setSelected(null); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);
  return (
    <>
      <PageHeader section="Campus life" title="Little moments, big memories" subtitle="A visual diary of learning, making and celebrating together." breadcrumbs={["Campus Life", "Gallery"]} image="/school-photos/school-community.jpeg" />
      <main className="section-padding bg-white"><div className="container-shell">
        <div className="flex flex-wrap gap-2">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2.5 text-xs font-bold transition ${category === item ? "bg-navy text-white" : "border border-slate-200 text-slate-600 hover:border-amber"}`}>{item}</button>)}</div>
        {error && <p role="status" className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">{error}</p>}
        {loading && <p className="mt-5 text-sm text-slate-500">Loading gallery…</p>}
        <div className="mt-7 columns-1 gap-4 sm:columns-2 lg:columns-3">{items.map((item, index) => <Reveal key={item.id} delay={index * .035} className="mb-4 break-inside-avoid"><button onClick={() => setSelected(item)} aria-label={`Open photo: ${item.title}`} className="group relative block w-full overflow-hidden rounded-2xl bg-slate-100 text-left"><img src={item.imageUrl} alt={item.altText || item.title} loading="lazy" className="w-full object-cover transition duration-500 group-hover:scale-[1.03]" /><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent px-4 pb-4 pt-12 text-white"><span className="block text-[9px] font-bold uppercase tracking-widest text-white/70">{item.category}</span><span className="mt-1 block font-display text-sm font-extrabold">{item.title}</span></span></button></Reveal>)}</div>
        {!loading && !error && !items.length && <p className="mt-6 rounded-xl border border-slate-200 p-6 text-sm text-slate-500">No photos in this category yet.</p>}
      </div></main>
      {selected && <div role="dialog" aria-modal="true" aria-label={selected.title} className="fixed inset-0 z-[90] flex items-center justify-center bg-navy/90 p-4" onClick={() => setSelected(null)}><button onClick={() => setSelected(null)} aria-label="Close photo" className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white"><X size={21} /></button><div className="max-h-[85vh] max-w-5xl" onClick={(event) => event.stopPropagation()}><img src={selected.imageUrl} alt={selected.altText || selected.title} className="max-h-[78vh] max-w-full rounded-2xl object-contain" /><p className="mt-3 text-center text-sm font-bold text-white">{selected.title}</p></div></div>}
    </>
  );
}

export function NewsFeed() {
  return <Suspense fallback={<PageHeader section="News & notices" title="School updates" subtitle="Loading the latest news and notices." breadcrumbs={["News & Notices"]} />}><NewsFeedContent /></Suspense>;
}

function NewsFeedContent() {
  const { items, error, loading } = useRemoteList<Notice>("/api/notices", "News is temporarily unavailable.");
  const [category, setCategory] = useState("All");
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("search") || "");
  const categories = useMemo(() => ["All", ...new Set(items.map((item) => item.category))], [items]);
  const filtered = items.filter((item) => (category === "All" || item.category === category) && `${item.title} ${item.summary || item.description} ${item.content}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <PageHeader section="News & notices" title="A school community in the know" subtitle="Important updates, stories and dates from Amayra Public School." breadcrumbs={["News & Notices"]} image="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85" />
      <main className="section-padding bg-white"><div className="container-shell">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow">Latest updates</p><h2 className="heading-display mt-2 text-3xl font-extrabold">News from our school</h2></div><label className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} className="field h-11 pl-9 text-sm md:w-72" placeholder="Search notices" aria-label="Search notices" /></label></div>
        <div className="mt-5 flex flex-wrap gap-2">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-xs font-bold ${category === item ? "bg-navy text-white" : "border border-slate-200 text-slate-600 hover:border-amber"}`}>{item}</button>)}</div>
        {error && <p role="status" className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">{error}</p>}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{filtered.map((item, index) => <Reveal key={item.id} delay={index * .04}><article className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-soft">
          {item.imageUrl ? <img src={item.imageUrl} alt="" className="h-48 w-full object-cover" /> : <div className="flex h-48 items-center justify-center bg-gradient-to-br from-amber/20 to-sky-100 text-navy"><CalendarDays size={44} /></div>}
          <div className="p-5"><div className="flex items-center justify-between gap-3"><span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-700">{item.category}</span>{item.isPinned && <span className="rounded-full bg-amber/15 px-2 py-1 text-[9px] font-bold text-amber-800">Featured</span>}</div><h3 className="mt-2 font-display text-lg font-extrabold text-navy">{item.title}</h3><p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">{item.summary || item.description}</p><div className="mt-5 flex items-center justify-between"><span className="text-[10px] text-slate-400">{new Date(item.publishedAt || item.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span><Link href={`/news/${item.slug}`} className="inline-flex items-center gap-1 text-xs font-extrabold text-navy hover:text-amber-700">Read update <ArrowRight size={14} /></Link></div></div>
        </article></Reveal>)}</div>
        {loading && <p className="mt-6 text-sm text-slate-500">Loading notices…</p>}
        {!loading && !error && !filtered.length && <p className="mt-6 rounded-xl border border-slate-200 p-6 text-sm text-slate-500">No updates match your search.</p>}
      </div></main>
    </>
  );
}

export function NewsArticle({ slug }: { slug: string }) {
  const [notice, setNotice] = useState<Notice | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { fetch(`/api/notices/${encodeURIComponent(slug)}`).then(async (response) => { if (!response.ok) throw new Error(response.status === 404 ? "This notice could not be found." : "This notice is unavailable."); setNotice(await response.json() as Notice); }).catch((fetchError: unknown) => setError(fetchError instanceof Error ? fetchError.message : "This notice is unavailable.")); }, [slug]);
  if (error) return <><PageHeader section="News & notices" title="Notice unavailable" subtitle={error} breadcrumbs={["News", "Not found"]} /><main className="container-shell py-16"><Link href="/news" className="inline-flex items-center gap-2 text-sm font-bold text-navy"><ArrowLeft size={16} /> All news</Link></main></>;
  if (!notice) return <><PageHeader section="News & notices" title="Loading notice…" subtitle="Please wait while we load this school update." breadcrumbs={["News", "Notice"]} /><main className="container-shell py-16 text-sm text-slate-500">Loading notice…</main></>;
  return (
    <>
      <PageHeader section={notice.category} title={notice.title} subtitle={notice.summary || notice.description} image={notice.imageUrl || undefined} breadcrumbs={["News & Notices", notice.title]} />
      <main className="section-padding bg-white"><article className="container-shell max-w-3xl">
        <Link href="/news" className="mb-7 inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-navy"><ArrowLeft size={15} /> Back to news</Link>
        <p className="flex items-center gap-2 text-xs font-semibold text-slate-400"><CalendarDays size={14} />{new Date(notice.publishedAt || notice.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {notice.category}</p>
        {notice.imageUrl && <img src={notice.imageUrl} alt="" className="mt-6 max-h-[460px] w-full rounded-3xl object-cover" />}
        <div className="prose-school mt-8 whitespace-pre-line text-base leading-8 text-slate-600">{notice.content || notice.description}</div>
        <div className="mt-10 rounded-2xl bg-canvas p-6"><h2 className="font-display text-lg font-extrabold text-navy">Need more information?</h2><p className="mt-2 text-sm text-slate-500">Our school team is happy to help with this notice or any other question.</p><Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-navy">Contact the school <ArrowUpRight size={15} /></Link></div>
      </article></main>
    </>
  );
}

export function UniformTransportGuide() {
  const [tab, setTab] = useState("Office hours");
  const panels: Record<string, { icon: typeof Bus; title: string; body: string; items: string[] }> = {
    "Office hours": { icon: Clock3, title: "Contact the school during office hours", body: "The admissions office and front desk are available Monday to Saturday, 8:30 AM to 3:30 PM. These are office hours, not published student-day timings.", items: ["Call +91 9821235034", "Email amayrapublicschool@gmail.com", "Ask the team to confirm current school-day arrangements"] },
    "Uniform information": { icon: GraduationCap, title: "Ask about uniform requirements", body: "Contact the school office for current uniform details and guidance for your child's class.", items: ["Confirm requirements before purchasing", "Ask the office about class-specific details", "Contact the team if you need help"] },
    "Transport information": { icon: Bus, title: "Ask about transport options", body: "Please contact the school to confirm whether transport is available for your locality and to discuss current arrangements.", items: ["Share your locality with the school team", "Confirm availability directly with the office", "Ask about any current route or service details"] },
  };
  const current = panels[tab];
  const Icon = current.icon;
  return (
    <>
      <PageHeader section="Admissions" title="School-day information" subtitle="Contact the school team to confirm current routines, uniform details and transport options." breadcrumbs={["Admissions", "School-day information"]} image="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85" />
      <main className="section-padding bg-white"><div className="container-shell grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
        <div><p className="eyebrow">Family information</p><h2 className="heading-display mt-2 text-3xl font-extrabold">Get the latest details from our team</h2><p className="mt-3 text-sm leading-6 text-slate-500">Select a topic. For current policies, schedules and availability, please contact the school directly.</p><div role="tablist" aria-label="School-day information" className="mt-6 grid gap-2">{Object.keys(panels).map((item) => <button key={item} role="tab" aria-selected={tab === item} onClick={() => setTab(item)} className={`rounded-xl px-4 py-3 text-left text-sm font-bold transition ${tab === item ? "bg-navy text-white" : "border border-slate-200 text-slate-600 hover:border-amber"}`}>{item}</button>)}</div></div>
        <div role="tabpanel" className="rounded-3xl border border-slate-200 bg-canvas p-6 sm:p-9"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber/20 text-amber-800"><Icon size={25} /></div><h3 className="mt-6 font-display text-2xl font-extrabold text-navy">{current.title}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{current.body}</p><ul className="mt-6 space-y-3">{current.items.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><Check size={12} /></span>{item}</li>)}</ul><a href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-navy">Ask the school office <ArrowRight size={15} /></a></div>
      </div></main>
    </>
  );
}

function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    try {
      const response = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentName: fields.parentName, parentName: fields.parentName, mobile: fields.mobile, classApplied: "Not specified", address: "Contact / callback enquiry", question: fields.question, website: fields.website }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your request.");
      form.reset();
      setState("done");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to send your request.");
      setState("error");
    }
  }
  return <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8"><p className="eyebrow">We’re here to help</p><h2 className="heading-display mt-2 text-2xl font-extrabold">Request a callback</h2>{state === "done" ? <div role="status" className="mt-8 rounded-2xl bg-emerald-50 p-5 text-sm font-semibold text-emerald-800">Thank you. The school team has received your callback request.</div> : <form onSubmit={submit} className="mt-6 grid gap-4"><label className="text-xs font-bold text-slate-700">Your name<input required minLength={2} name="parentName" className="field mt-2 text-sm font-normal" /></label><label className="text-xs font-bold text-slate-700">Mobile number<input required name="mobile" type="tel" pattern="[+]?[0-9 ()-]{8,20}" className="field mt-2 text-sm font-normal" /></label><label className="text-xs font-bold text-slate-700">How can we help?<textarea required minLength={4} maxLength={1000} name="question" rows={4} className="field mt-2 text-sm font-normal" /></label><label aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">Leave empty<input tabIndex={-1} autoComplete="off" name="website" /></label>{state === "error" && <p role="alert" className="text-sm text-red-600">{error}</p>}<button disabled={state === "sending"} className="rounded-full bg-navy px-5 py-3.5 text-sm font-extrabold text-white disabled:opacity-60">{state === "sending" ? "Sending…" : "Request a callback"}</button></form>}</section>;
}

export function ContactPage() {
  const mapQuery = `${school.name}, ${school.address}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=17&output=embed`;

  return (
    <>
      <PageHeader section="Contact" title="We&apos;d love to hear from you" subtitle="Connect with our school team about admissions, campus visits or any other question." breadcrumbs={["Contact Us"]} image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85" />
      <main className="section-padding bg-white"><div className="container-shell grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <div><p className="eyebrow">Contact the school</p><h2 className="heading-display mt-2 text-3xl font-extrabold">Let&apos;s start a conversation</h2><p className="mt-3 text-sm leading-6 text-slate-500">Our office can help with enrollment, transfers, campus visits and questions about learning.</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a href={`tel:${school.phone}`} className="rounded-2xl border border-slate-200 p-5 transition hover:border-amber"><Phone className="text-amber-700" size={19} /><p className="mt-3 text-xs font-bold text-slate-400">Call the school</p><p className="mt-1 font-display font-extrabold text-navy">{school.phoneDisplay}</p></a>
            <a href={`mailto:${school.email}`} className="rounded-2xl border border-slate-200 p-5 transition hover:border-amber"><Mail className="text-amber-700" size={19} /><p className="mt-3 text-xs font-bold text-slate-400">Email the school</p><p className="mt-1 break-all font-display font-extrabold text-navy">{school.email}</p></a>
            <div className="rounded-2xl border border-slate-200 p-5"><MapPin className="text-amber-700" size={19} /><p className="mt-3 text-xs font-bold text-slate-400">Visit us</p><p className="mt-1 font-display font-extrabold text-navy">{school.address}</p></div>
          </div>
          <div className="mt-5 rounded-2xl bg-canvas p-5"><p className="text-xs font-extrabold text-navy">Office hours</p><p className="mt-2 text-xs leading-5 text-slate-500">{school.officeHours}. Please call or email to arrange a campus visit.</p></div>
        </div>
        <div className="space-y-5"><ContactForm />
        <div className="overflow-hidden rounded-3xl border border-slate-200"><div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5"><div><p className="font-display font-extrabold text-navy">Find our campus</p><p className="mt-1 text-[10px] text-slate-400">{school.address}</p></div><div className="flex shrink-0 items-center gap-3"><a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-navy transition hover:text-amber-700">Open in Maps <ArrowUpRight size={14} /></a><MapPin size={20} className="text-amber-700" /></div></div><iframe title="Map to Amayra Public School, House No. 190, Village Masavi" src={mapEmbedUrl} className="h-72 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        </div>
      </div></main>
    </>
  );
}

export function ApplyPage() {
  return (
    <>
      <PageHeader section="Admissions" title="Begin your family's school journey" subtitle="Send an enquiry to our admissions team. We’ll guide you through class placement and next steps." breadcrumbs={["Admissions", "Apply / Enquire"]} image="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=85" />
      <main className="section-padding bg-canvas"><div className="container-shell grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">A helpful first step</p><h2 className="heading-display mt-2 text-3xl font-extrabold">Admission enquiries for Nursery to Class 8</h2><p className="mt-4 text-sm leading-7 text-slate-500">Share your child&apos;s details, age and the class you are considering. The admissions team will guide you about enrollment, current availability and next steps.</p><ol className="mt-7 space-y-4">{["Book a campus tour", "Submit the admission enquiry form", "Meet with the school team", "Complete the requested documents and registration"].map((item, index) => <li key={item} className="flex items-center gap-3 text-sm font-semibold text-slate-700"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber/20 text-xs font-black text-amber-800">0{index + 1}</span>{item}</li>)}</ol></div><AdmissionForm /></div></main>
    </>
  );
}
