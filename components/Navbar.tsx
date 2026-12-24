"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, ChevronDown, Mail, Menu, Phone, Search, X } from "lucide-react";
import { school } from "@/lib/school";

const groups = [
  { title: "About", href: "/about/profile", links: [["School profile", "/about/profile"], ["Campus & visits", "/about/campus"], ["Learning approach", "/about/vision-mission"], ["Welcome note", "/about/leadership"], ["Learning wings", "/about/house-system"]] },
  { title: "Academics", href: "/academics/curriculum", links: [["Learning pathway", "/academics/curriculum"], ["Teaching approach", "/academics/faculty"], ["Office hours", "/academics/timings"], ["Family information", "/academics/attendance-rules"], ["STEM & languages", "/academics/labs"]] },
  { title: "Programs", href: "/programs/co-curricular", links: [["Early exploration", "/programs/mid-brain"], ["Critical thinking & STEM", "/programs/robotics-coding"], ["Foundational learning", "/programs/co-curricular"]] },
  { title: "Admissions", href: "/admissions/process", links: [["How to join", "/admissions/process"], ["Apply / enquire", "/admissions/apply"], ["School-day information", "/admissions/uniform-transport"], ["Parent FAQs", "/admissions/faq"]] },
  { title: "Campus Life", href: "/campus-life/events", links: [["Learning together", "/campus-life/events"], ["Middle wing", "/campus-life/student-council"], ["Photo gallery", "/campus-life/gallery"]] },
  { title: "News", href: "/news", links: [["News & notices", "/news"], ["Contact us", "/contact"]] },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = search.trim();
    router.push(value ? `/news?search=${encodeURIComponent(value)}` : "/news");
    setOpen(false);
    setActive(null);
  }

  return (
    <>
      <a href="#main" className="sr-only-focusable">Skip to content</a>
      <div className="bg-gradient-to-r from-[#0B1F38] via-navy to-[#153558] text-[10px] font-semibold text-white/75">
        <div className="container-shell flex min-h-10 items-center justify-between gap-4 py-1">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            <a href={`tel:${school.phone}`} className="inline-flex shrink-0 items-center gap-1.5 transition-colors hover:text-amber"><Phone size={12} />{school.phoneDisplay}</a>
            <a href={`mailto:${school.email}`} className="hidden min-w-0 items-center gap-1.5 truncate transition-colors hover:text-amber sm:inline-flex"><Mail size={12} />{school.email}</a>
          </div>
          <div className="hidden shrink-0 items-center gap-4 sm:flex">
            <span className="text-white/60">Nursery to Class 8 · Ages 2–14</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[9px] font-bold text-white/85"><span className="h-1.5 w-1.5 rounded-full bg-amber" />Running since 2021</span>
          </div>
        </div>
      </div>
      <div className="overflow-hidden border-b border-amber-400/40 bg-amber py-1.5 text-[10px] font-extrabold text-navy" aria-label="School information">
        <div className="ticker-track flex w-max items-center gap-12 whitespace-nowrap">
          {Array.from({ length: 4 }, (_, index) => <span key={index} aria-hidden={index > 0}>Learning rooted in joy, safety and academic curiosity <span className="mx-4">✦</span> Three learning wings: Early Years, Primary and Middle <span className="mx-4">✦</span> Book a campus tour with our admissions team <span className="mx-4">✦</span></span>)}
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 shadow-[0_8px_28px_rgba(15,41,74,0.07)] backdrop-blur-xl">
        <nav className="container-shell flex min-h-[78px] items-center justify-between gap-3" aria-label="Main navigation">
          <Link href="/" className="flex shrink-0 items-center rounded-xl px-1 py-1 transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2" aria-label={`${school.name} home`}>
            <Image src="/school-logo.jpeg" alt="Amayra Public School" width={240} height={81} priority className="h-11 w-auto max-w-[48vw] object-contain sm:h-12 lg:h-14" />
          </Link>
          <div className="hidden items-center gap-0.5 xl:flex">
            {groups.map((group) => {
              const root = group.href.split("/").slice(0, 2).join("/");
              const menuId = `mega-menu-${group.title.toLowerCase().replace(/\s+/g, "-")}`;
              const isCurrent = pathname === root || pathname.startsWith(`${root}/`);
              return (
                <div key={group.title} className="relative" onMouseEnter={() => setActive(group.title)} onMouseLeave={() => setActive(null)}>
                  <div className={`flex items-center rounded-full p-1 transition-colors ${isCurrent ? "bg-amber/10" : "hover:bg-slate-50"}`}>
                    <Link href={group.href} aria-current={isCurrent ? "page" : undefined} onClick={() => setActive(null)} className={`rounded-full px-3 py-2.5 text-[13px] font-bold transition-colors ${isCurrent ? "text-navy" : "text-slate-600 hover:text-navy"}`}>{group.title}</Link>
                    <button type="button" aria-label={`Open ${group.title} menu`} aria-expanded={active === group.title} aria-controls={menuId} onClick={() => setActive(active === group.title ? null : group.title)} className={`rounded-full p-2 text-slate-400 transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber ${active === group.title ? "text-navy" : ""}`}><ChevronDown size={13} className={`transition-transform ${active === group.title ? "rotate-180" : ""}`} /></button>
                  </div>
                  {active === group.title && <div id={menuId} className="absolute left-1/2 top-full z-50 w-[min(960px,calc(100vw-2rem))] -translate-x-1/2 rounded-b-3xl border border-slate-100 bg-white p-5 shadow-[0_24px_70px_rgba(15,41,74,0.18)] sm:p-7">
                    <div className="mb-4 flex items-end justify-between gap-4 border-b border-slate-100 pb-4"><div><p className="eyebrow">{school.name}</p><p className="mt-1 font-display text-xl font-extrabold text-navy">Explore {group.title.toLowerCase()}</p></div><Link href={group.href} onClick={() => setActive(null)} className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-navy transition-colors hover:text-amber-700">View all <ArrowUpRight size={14} /></Link></div>
                    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{group.links.map(([label, href]) => <Link href={href} key={href} onClick={() => setActive(null)} className="group flex items-center justify-between gap-3 rounded-xl border border-transparent bg-slate-50/70 px-4 py-3.5 text-sm font-semibold text-slate-600 transition hover:border-amber/30 hover:bg-amber/10 hover:text-navy">{label}<ArrowUpRight size={14} className="shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-700" /></Link>)}</div>
                  </div>}
                </div>
              );
            })}
          </div>
          <div className="hidden items-center gap-3 xl:flex">
            <form onSubmit={submitSearch} role="search" className="flex h-10 items-center rounded-full border border-slate-200 px-3 transition focus-within:border-amber focus-within:ring-2 focus-within:ring-amber/15"><Search size={15} className="shrink-0 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search news and notices" placeholder="Search" className="w-20 bg-transparent pl-2 text-xs outline-none" /></form>
            <Link href="/admissions/apply" className="inline-flex items-center gap-1.5 rounded-full bg-amber px-4 py-3 text-xs font-extrabold text-navy shadow-sm transition hover:-translate-y-0.5 hover:bg-amber-400 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2">Apply now <ArrowUpRight size={14} /></Link>
          </div>
          <Link href="/admissions/apply" className="hidden shrink-0 items-center gap-1 rounded-full bg-amber px-3.5 py-2.5 text-xs font-extrabold text-navy transition hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 sm:inline-flex xl:hidden">Apply <ArrowUpRight size={14} /></Link>
          <button type="button" className="rounded-xl border border-slate-200 bg-white p-2.5 text-navy shadow-sm transition hover:border-amber/60 hover:bg-amber/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 xl:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-site-menu">
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>
        {open && <div id="mobile-site-menu" role="navigation" aria-label="Mobile navigation" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-slate-100 bg-white px-4 py-4 shadow-[0_18px_36px_rgba(15,41,74,0.08)] xl:hidden">
          <form onSubmit={submitSearch} role="search" className="mb-3 flex h-11 items-center rounded-xl border border-slate-200 px-3 transition focus-within:border-amber focus-within:ring-2 focus-within:ring-amber/15"><Search size={16} className="shrink-0 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search news and notices" placeholder="Search news and notices" className="w-full bg-transparent pl-2 text-sm outline-none" /></form>
          <div className="grid gap-1">{groups.map((group) => {
            const root = group.href.split("/").slice(0, 2).join("/");
            const isCurrent = pathname === root || pathname.startsWith(`${root}/`);
            return <div key={group.title} className="border-b border-slate-100 py-1"><div className="flex items-center justify-between"><Link href={group.href} aria-current={isCurrent ? "page" : undefined} onClick={() => setOpen(false)} className={`px-2 py-2.5 text-sm font-bold ${isCurrent ? "text-amber-800" : "text-navy"}`}>{group.title}</Link><button type="button" aria-expanded={active === group.title} aria-controls={`mobile-links-${group.title.toLowerCase().replace(/\s+/g, "-")}`} aria-label={`Toggle ${group.title} links`} onClick={() => setActive(active === group.title ? null : group.title)} className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-50"><ChevronDown size={17} className={`transition-transform ${active === group.title ? "rotate-180" : ""}`} /></button></div>{active === group.title && <div id={`mobile-links-${group.title.toLowerCase().replace(/\s+/g, "-")}`} className="grid grid-cols-2 gap-1 pb-2 pl-2">{group.links.map(([label, href]) => <Link href={href} onClick={() => setOpen(false)} key={href} className="rounded-lg px-2 py-2 text-xs text-slate-500 transition hover:bg-slate-50 hover:text-navy">{label}</Link>)}</div>}</div>;
          })}</div>
          <Link href="/admissions/apply" onClick={() => setOpen(false)} className="mt-4 block rounded-full bg-amber px-5 py-3 text-center text-sm font-extrabold text-navy shadow-sm transition hover:bg-amber-400">Apply now</Link>
        </div>}
      </header>
    </>
  );
}
