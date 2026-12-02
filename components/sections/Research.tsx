import { research } from "@/data/site";
import SectionTitle from "../SectionTitle";
import Reveal from "../Reveal";

export default function Research() {
  return (
    <section id="research" className="px-6 py-28 md:px-12 md:py-40">
      <SectionTitle index="04" kicker="Research" title="Deep learning for the heart." />

      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-panel p-8 md:p-14">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan/15 blur-3xl" />

          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{research.label}</p>
            <h3 className="mt-4 max-w-3xl font-serif text-4xl italic leading-tight md:text-6xl">{research.title}</h3>
            <p className="mt-6 text-sm text-muted">
              Supervisor: {research.supervisor} · Co-author: {research.coAuthor}
            </p>

            {/* method pipeline */}
            <div className="mt-12 grid gap-3 md:grid-cols-4">
              {research.pipeline.map((p, i) => (
                <div key={p.step} className="relative rounded-xl border border-line bg-bg/60 p-5">
                  <span className="font-mono text-[10px] text-muted">STEP {i + 1}</span>
                  <p className="mt-2 text-lg font-semibold">{p.step}</p>
                  <p className="mt-1 text-sm text-muted">{p.detail}</p>
                  {i < research.pipeline.length - 1 && (
                    <span className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-cyan md:block">→</span>
                  )}
                </div>
              ))}
            </div>

            {/* results */}
            <div className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-3">
              {research.metrics.map((m) => (
                <div key={m.label}>
                  <p className="glow-text text-4xl font-semibold md:text-5xl">{m.value}</p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted">{m.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <a
                href="/work/coronary-stenosis-detection"
                className="rounded-full bg-fg px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-bg transition-colors hover:bg-cyan"
              >
                Read the details
              </a>
              <span className="font-mono text-xs text-muted">{research.status}</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
