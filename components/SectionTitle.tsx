import Reveal from "./Reveal";

export default function SectionTitle({ index, kicker, title }: { index: string; kicker: string; title: string }) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
        <span className="text-cyan">{index}</span> — {kicker}
      </p>
      <h2 className="mt-4 max-w-4xl text-[2.5rem] font-semibold leading-[0.95] tracking-tight [overflow-wrap:anywhere] sm:text-5xl md:text-7xl">{title}</h2>
    </Reveal>
  );
}
