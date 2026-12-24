import { ArrowRight, Check, Clock3, Phone } from "lucide-react";
import AdmissionForm from "@/components/AdmissionForm";
import Reveal from "@/components/Reveal";
import { About, Academics, AdmissionsBanner, CampusAndContact, FAQSection, Gallery, Hero, NoticeBoard, Programs } from "@/components/Sections";
import { school } from "@/lib/school";

export default function HomePage() {
  return (
    <main>
      <Reveal><Hero /></Reveal>
      <Reveal><About /></Reveal>
      <Reveal><Programs /></Reveal>
      <Reveal><Academics /></Reveal>
      <Reveal><NoticeBoard /></Reveal>
      <Reveal><Gallery /></Reveal>
      <Reveal><FAQSection /></Reveal>
      <Reveal><AdmissionsBanner /></Reveal>
      <section id="admissions" className="section-padding bg-canvas">
        <div className="container-shell grid items-start gap-12 lg:grid-cols-[.78fr_1.22fr]">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">Admissions · Nursery to Class 8</p>
            <h2 className="heading-display mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">Find the place where your child can flourish.</h2>
            <p className="mt-5 text-sm leading-7 text-slate-500">Every great journey begins with a conversation. Share a few details and our admissions team will guide you through the next steps.</p>
            <div className="mt-7 space-y-4">{["A welcoming introduction to our school", "Guidance on the right class and next steps", "A chance to ask about campus and learning"].map((item) => <p key={item} className="flex items-center gap-3 text-sm font-semibold text-slate-700"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><Check size={14} /></span>{item}</p>)}</div>
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5"><p className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Need help right now?</p><a href={`tel:${school.phone}`} className="mt-3 flex items-center gap-3 text-sm font-bold text-navy"><Phone size={17} className="text-amber-600" />{school.phoneDisplay}</a><p className="mt-2 flex items-center gap-3 text-xs text-slate-500"><Clock3 size={16} />{school.officeHours}</p><a href="/admissions/process" className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-navy">See the admission process <ArrowRight size={14} /></a></div>
          </div>
          <AdmissionForm />
        </div>
      </section>
      <Reveal><CampusAndContact /></Reveal>
    </main>
  );
}
