import { skills } from "@/data/site";
import SectionTitle from "../SectionTitle";
import Reveal from "../Reveal";

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-28 md:px-12 md:py-40">
      <SectionTitle index="03" kicker="Toolkit" title="What I work with." />
      <div className="border-t border-line">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={0.05 * i}>
            <div className="group grid gap-4 border-b border-line py-8 transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:items-center">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted md:col-span-3">
                <span className="text-cyan">0{i + 1}</span> {g.group}
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-2 md:col-span-9">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="text-2xl font-medium text-fg/80 transition-colors group-hover:text-fg md:text-3xl"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
