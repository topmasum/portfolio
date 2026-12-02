import { activities } from "@/data/site";
import SectionTitle from "../SectionTitle";
import Reveal from "../Reveal";

export default function Activities() {
  return (
    <section id="activities" className="px-6 py-28 md:px-12 md:py-40">
      <SectionTitle index="05" kicker="Beyond code" title="Extracurricular." />

      <div className="grid gap-6 md:grid-cols-3">
        {activities.map((a, i) => {
          const card = (
            <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel p-6 sm:p-8 md:min-h-[260px] md:justify-between transition-colors hover:border-white/25">
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet/20 opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative flex items-center justify-between">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="rounded-full border border-cyan/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">
                  {a.tag}
                </span>
              </div>
              <div className="relative mt-6 md:mt-10">
                <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">{a.role}</h3>
                <p className="mt-1 font-serif text-xl italic text-muted">{a.org}</p>
                {a.detail && <p className="mt-4 text-sm leading-relaxed text-muted">{a.detail}</p>}
                {a.href && (
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em]">
                    Visit <span className="transition-transform group-hover:translate-x-1">↗</span>
                  </span>
                )}
              </div>
            </div>
          );

          return (
            <Reveal key={a.role} delay={0.08 * i}>
              {a.href ? (
                <a href={a.href} target="_blank" rel="noreferrer" className="block h-full">
                  {card}
                </a>
              ) : (
                card
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
