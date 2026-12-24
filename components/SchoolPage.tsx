import { ArrowRight, BookOpenCheck } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { pageContent } from "@/lib/page-content";

export default function SchoolPage({ page }: { page: keyof typeof pageContent }) {
  const content = pageContent[page];
  if (!content) return null;

  return (
    <>
      <PageHeader section={content.section} title={content.title} subtitle={content.subtitle} image={content.image} breadcrumbs={[content.section, content.title]} />
      <main className="section-padding bg-white">
        <div className="container-shell">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_.85fr]">
            <Reveal>
              <p className="eyebrow">Amayra Public School</p>
              <p className="mt-4 font-display text-xl font-bold leading-9 text-navy sm:text-2xl">{content.intro}</p>
            </Reveal>
            <Reveal delay={0.08} className="overflow-hidden rounded-[1.75rem]">
              {content.supportingImages?.length ? (
                <div className="grid grid-cols-2 gap-3">
                  {[{ src: content.image, alt: "Amayra Public School owner", caption: "Our owner" }, ...content.supportingImages].map((item) => (
                    <figure key={item.src} className="relative overflow-hidden rounded-2xl">
                      <img src={item.src} alt={item.alt} className="h-64 w-full object-cover object-center sm:h-72" />
                      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent px-3 pb-3 pt-8 text-xs font-bold text-white sm:px-4 sm:pb-4">
                        {item.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <img src={content.image} alt="" className="h-64 w-full object-cover sm:h-72" />
              )}
            </Reveal>
          </div>
          {content.highlights.length > 0 && <div className={`mt-12 grid gap-4 sm:grid-cols-2 ${content.highlights.length >= 5 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {content.highlights.map((item, index) => {
              return <Reveal key={item.title} delay={index * 0.045} className="h-full">
              <article className="h-full rounded-2xl border border-slate-200 bg-canvas p-5 transition duration-300 hover:-translate-y-1 hover:border-amber/60 hover:shadow-soft">
                {item.label && <p className="text-[9px] font-extrabold uppercase tracking-[.15em] text-amber-700">{item.label}</p>}
                <h2 className="mt-2 font-display text-lg font-extrabold text-navy">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.body}</p>
              </article>
            </Reveal>;
            })}
          </div>}
          {content.sections.length > 0 && <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {content.sections.map((item, index) => <Reveal key={item.title} delay={index * 0.06}>
              <article className="h-full rounded-3xl border border-slate-200 p-6 sm:p-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber/15 text-amber-800"><BookOpenCheck size={20} /></div>
                <h2 className="mt-5 font-display text-xl font-extrabold text-navy">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-500">{item.body}</p>
                {item.bullets && <ul className="mt-4 space-y-2">{item.bullets.map((bullet) => <li key={bullet} className="flex gap-2 text-sm leading-6 text-slate-600"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />{bullet}</li>)}</ul>}
              </article>
            </Reveal>)}
          </div>}
          {content.cta && <Reveal className="mt-12">
            <aside className="flex flex-col justify-between gap-5 rounded-3xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-8">
              <div><p className="text-[10px] font-extrabold uppercase tracking-widest text-amber">Ready to learn more?</p><p className="mt-2 max-w-xl text-sm leading-6 text-white/65">{content.cta.note}</p></div>
              <a href={content.cta.href} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-amber px-5 py-3.5 text-sm font-extrabold text-navy transition hover:bg-amber-400">{content.cta.label}<ArrowRight size={16} /></a>
            </aside>
          </Reveal>}
        </div>
      </main>
    </>
  );
}
