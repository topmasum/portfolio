import { site } from "@/data/site";
import SectionTitle from "../SectionTitle";
import Reveal from "../Reveal";
import Photo from "../Photo";
import CountUp from "../CountUp";

export default function About() {
  return (
    <section id="about" className="px-6 py-28 md:px-12 md:py-40">
      <SectionTitle index="01" kicker="About" title="Building for phones, browsers and hospitals." />

      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <Photo />
        </Reveal>

        <div className="md:col-span-7 md:col-start-6">
          <Reveal>
            <p className="text-2xl leading-snug md:text-3xl">{site.about[0]}</p>
          </Reveal>
          {site.about.slice(1).map((p, i) => (
            <Reveal key={i} delay={0.1 * (i + 1)}>
              <p className="mt-6 text-lg leading-relaxed text-muted">{p}</p>
            </Reveal>
          ))}

          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {site.stats.map((s, i) => (
              <Reveal key={s.label} delay={0.08 * i} className="bg-bg p-5 sm:p-6">
                <p className="glow-text whitespace-nowrap text-3xl font-semibold tabular-nums sm:text-4xl xl:text-5xl">
                  {"countUp" in s && s.countUp ? <CountUp value={s.value} /> : s.value}
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted">{s.label}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Achievements & activities</p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {site.achievements.map((a) => {
                const inner = (
                  <>
                    <span className="text-lg">{a.title}</span>
                    {a.detail && <span className="text-sm text-muted md:text-right">{a.detail}</span>}
                  </>
                );
                return (
                  <li key={a.title}>
                    {a.href ? (
                      <a
                        href={a.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-col gap-1 py-4 transition-colors hover:text-cyan md:flex-row md:items-center md:justify-between md:gap-6"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex flex-col gap-1 py-4 md:flex-row md:items-center md:justify-between md:gap-6">
                        {inner}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
