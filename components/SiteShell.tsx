"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock3, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Chatbot from "@/components/Chatbot";
import { school } from "@/lib/school";

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <>{children}</>;

  return (
    <>
      <Navbar />
      <div id="main">{children}</div>
      <footer className="bg-navy pb-24 pt-14 text-white sm:pb-10">
        <div className="container-shell grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_.9fr_1fr]">
          <div>
            <Link href="/" className="inline-flex rounded-xl bg-white px-2 py-1"><Image src="/school-logo.jpeg" alt="Amayra Public School" width={200} height={68} className="h-12 w-auto object-contain" /></Link>
            <p className="mt-4 max-w-xs text-xs leading-6 text-white/55">Nursery to Class 8 learning rooted in joy, safety and academic curiosity.</p>
            <div className="mt-4 flex gap-2"><a href="#" aria-label="Instagram" className="rounded-lg bg-white/10 p-2 text-white/70 hover:text-amber"><Instagram size={16} /></a><a href="#" aria-label="Facebook" className="rounded-lg bg-white/10 p-2 text-white/70 hover:text-amber"><Facebook size={16} /></a></div>
          </div>
          <div><h2 className="text-xs font-extrabold uppercase tracking-widest text-white/85">About & learning</h2><div className="mt-4 grid gap-3 text-xs text-white/55"><Link href="/about/profile" className="hover:text-amber">School profile</Link><Link href="/about/leadership" className="hover:text-amber">Leadership</Link><Link href="/academics/curriculum" className="hover:text-amber">Curriculum</Link><Link href="/academics/faculty" className="hover:text-amber">Teaching approach</Link><Link href="/programs/co-curricular" className="hover:text-amber">Programs</Link></div></div>
          <div><h2 className="text-xs font-extrabold uppercase tracking-widest text-white/85">For families</h2><div className="mt-4 grid gap-3 text-xs text-white/55"><Link href="/admissions/process" className="hover:text-amber">Admissions process</Link><Link href="/admissions/apply" className="hover:text-amber">Apply / enquire</Link><Link href="/admissions/uniform-transport" className="hover:text-amber">School-day information</Link><Link href="/admissions/faq" className="hover:text-amber">Parent FAQs</Link><Link href="/news" className="hover:text-amber">News & notices</Link><Link href="/contact" className="hover:text-amber">Contact</Link></div></div>
          <div><h2 className="text-xs font-extrabold uppercase tracking-widest text-white/85">Find us</h2><p className="mt-4 flex items-start gap-2 text-xs leading-5 text-white/55"><MapPin size={15} className="mt-0.5 shrink-0 text-amber" />{school.address}</p><a href={`tel:${school.phone}`} className="mt-3 flex items-center gap-2 text-xs text-white/55"><Phone size={14} className="text-amber" />{school.phoneDisplay}</a><a href={`mailto:${school.email}`} className="mt-3 flex items-center gap-2 text-xs text-white/55"><Mail size={14} className="text-amber" />{school.email}</a><p className="mt-3 flex items-center gap-2 text-xs text-white/55"><Clock3 size={14} className="text-amber" />{school.officeHours}</p><a href={`mailto:${school.email}`} className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-bold hover:border-amber hover:text-amber">Email admissions <ArrowUpRight size={13} /></a></div>
        </div>
        <div className="container-shell flex flex-col justify-between gap-2 pt-5 text-[10px] text-white/40 sm:flex-row"><span>© {new Date().getFullYear()} Amayra Public School. All rights reserved.</span><span>Nursery to Class 8 · Ages 2–14</span></div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-slate-200 bg-white/95 px-1 pb-[env(safe-area-inset-bottom)] pt-2 shadow-[0_-8px_24px_rgba(15,23,42,.08)] backdrop-blur md:hidden">
        <a href={`tel:${school.phone}`} className="flex flex-col items-center gap-1 py-1.5 text-[9px] font-bold text-slate-600"><Phone size={17} />Call</a>
        <a href={`mailto:${school.email}`} className="flex flex-col items-center gap-1 py-1.5 text-[9px] font-bold text-slate-600"><Mail size={17} />Email</a>
        <Link href="/admissions/apply" className="flex flex-col items-center gap-1 py-1.5 text-[9px] font-bold text-slate-600"><ArrowUpRight size={17} />Apply now</Link>
        <button onClick={() => window.dispatchEvent(new Event("open-school-chat"))} className="flex flex-col items-center gap-1 py-1.5 text-[9px] font-bold text-slate-600"><span className="text-base leading-[17px]">✦</span>Ask AI</button>
      </div>
      <Chatbot />
    </>
  );
}
