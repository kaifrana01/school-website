import { ChevronRight } from "lucide-react";
import Link from "next/link";

type Props = { section: string; title: string; subtitle: string; image?: string; breadcrumbs?: string[] };

export default function PageHeader({ section, title, subtitle, image, breadcrumbs = [section] }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-14 text-white sm:py-20">
      {image && <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/95 to-navy/65" />
      <div className="container-shell">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-[10px] font-semibold text-white/55 sm:text-xs">
          <Link href="/" className="transition hover:text-amber">Home</Link>
          {breadcrumbs.map((item, index) => <span key={`${item}-${index}`} className="flex items-center gap-2"><ChevronRight size={12} /><span className={index === breadcrumbs.length - 1 ? "text-amber" : ""}>{item}</span></span>)}
        </nav>
        <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-amber">{section}</p>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-[-.045em] sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">{subtitle}</p>
      </div>
    </section>
  );
}
