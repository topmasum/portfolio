import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, site } from "@/data/site";
import Footer from "@/components/sections/Footer";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.title} — ${site.name}`, description: p.summary } : {};
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const [heroImage, ...moreImages] = p.images ?? [];

  return (
    <main style={{ "--accent": p.accent } as CSSProperties}>
      <ScrollProgress color={p.accent} />

      {/* ───────── Hero ───────── */}
      <section className="relative isolate overflow-hidden px-6 pb-20 pt-28 md:px-12 md:pt-32">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div
            className="absolute -top-48 right-[-15%] h-[720px] w-[720px] rounded-full opacity-25 blur-[140px]"
            style={{ background: p.accent }}
          />
          <div className="absolute -bottom-40 left-[-10%] h-[420px] w-[420px] rounded-full bg-violet/15 blur-[120px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        </div>

        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <Link href="/#work" className="transition-colors hover:text-fg">
            ← All work
          </Link>
          <span>
            Project <span className="text-fg">{pad(index + 1)}</span> / {pad(projects.length)}
          </span>
        </div>

        <div className="mt-16 grid items-center gap-16 md:mt-20 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: p.accent }}>
                {p.category}
              </p>
              <h1 className="mt-5 text-6xl font-semibold leading-[0.92] tracking-tight md:text-8xl">{p.title}</h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted md:text-2xl">{p.summary}</p>
            </Reveal>
            {p.links.length > 0 && (
              <Reveal delay={0.2}>
                <div className="mt-10 flex flex-wrap gap-3">
                  {p.links.map((l, i) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className={
                        i === 0
                          ? "rounded-full px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-bg transition-transform hover:-translate-y-0.5"
                          : "rounded-full border border-white/25 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      }
                      style={i === 0 ? { background: p.accent, boxShadow: `0 10px 40px -10px ${p.accent}` } : undefined}
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          {/* Showcase: floating logo (or project number) with orbit rings */}
          <Reveal delay={0.15} className="md:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[420px]">
              <div className="absolute inset-0 rounded-full border border-white/10" />
              <div className="absolute inset-[12%] rounded-full border border-dashed border-white/10" />
              <div
                className="absolute inset-[22%] rounded-full opacity-50 blur-3xl"
                style={{ background: p.accent }}
              />
              <span
                className="absolute left-[6%] top-[22%] h-2.5 w-2.5 rounded-full"
                style={{ background: p.accent, boxShadow: `0 0 16px ${p.accent}` }}
              />
              <span className="absolute bottom-[14%] right-[10%] h-2 w-2 rounded-full bg-white/60" />
              <div className="absolute inset-[24%] animate-float">
                {p.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.logo}
                    alt={`${p.title} logo`}
                    className="h-full w-full rounded-[28%] border border-white/15 object-cover shadow-2xl"
                    style={{ boxShadow: `0 30px 80px -20px ${p.accent}` }}
                  />
                ) : (
                  <div
                    className="flex h-full w-full items-center justify-center rounded-[28%] border border-white/15 bg-panel font-serif text-8xl italic"
                    style={{ color: p.accent, boxShadow: `0 30px 80px -20px ${p.accent}` }}
                  >
                    {pad(index + 1)}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        {/* quick facts */}
        <Reveal delay={0.25}>
          <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
            <div className="bg-bg/80 p-6 backdrop-blur">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">Type</p>
              <p className="mt-2 text-lg">{p.category}</p>
            </div>
            <div className="bg-bg/80 p-6 backdrop-blur">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">Built with</p>
              <p className="mt-2 text-lg">{p.stack.slice(0, 3).join(" · ") || "—"}</p>
            </div>
            <div className="bg-bg/80 p-6 backdrop-blur">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">Key features</p>
              <p className="mt-2 text-lg">{p.highlights.length || "—"}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────── Screenshots ───────── */}
      {p.imageLayout === "phone" && p.images && p.images.length > 0 && (
        <section className="relative isolate px-6 pb-24 md:px-12">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[140px]"
            style={{ background: p.accent }}
          />
          <div className="snap-x snap-mandatory overflow-x-auto pb-4">
            <div className={`mx-auto flex w-max ${p.images.length > 3 ? "gap-6" : "gap-6 md:gap-10"}`}>
            {p.images.map((src, i) => (
              <Reveal key={src} delay={0.12 * i} className="shrink-0 snap-center">
                <div
                  className={`${p.images!.length > 3 ? "w-[210px] md:w-[230px]" : "w-[240px] md:w-[270px]"} ${
                    i % 2 === 1 ? "md:mt-16" : ""
                  }`}
                >
                  <div
                    className="relative overflow-hidden rounded-[2.6rem] border-[6px] border-[#1c1f2a] bg-black p-1.5 transition-transform duration-500 hover:-translate-y-2"
                    style={{ boxShadow: `0 40px 80px -30px ${p.accent}` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`${p.title} screenshot ${i + 1}`} className="w-full rounded-[2rem]" />
                  </div>
                </div>
              </Reveal>
            ))}
            </div>
          </div>
        </section>
      )}

      {heroImage && p.imageLayout !== "phone" && (
        <section className="px-6 pb-24 md:px-12">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl" style={{ boxShadow: `0 40px 120px -40px ${p.accent}` }}>
              <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-4 font-mono text-[11px] text-muted">{p.title}</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={heroImage} alt={`${p.title} screenshot`} className="w-full" />
            </div>
          </Reveal>
          {moreImages.length > 0 && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {moreImages.map((src, i) => (
                <Reveal key={src} delay={0.1 * i}>
                  <div className="group flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-line bg-panel p-3 transition-colors duration-300 hover:border-[var(--accent)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`${p.title} screenshot ${i + 2}`}
                      className="max-h-full max-w-full rounded-lg object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ───────── Highlights ───────── */}
      {p.highlights.length > 0 && (
        <section className="border-t border-line px-6 py-24 md:px-12">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
              <span style={{ color: p.accent }}>01</span> — What it does
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">Highlights</h2>
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {p.highlights.map((h, i) => (
              <Reveal key={h} delay={0.05 * i}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-panel/60 p-7 transition-colors duration-300 hover:border-[var(--accent)]">
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                    style={{ background: p.accent }}
                  />
                  <span className="font-mono text-sm" style={{ color: p.accent }}>
                    {pad(i + 1)}
                  </span>
                  <p className="relative mt-4 text-lg leading-relaxed">{h}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ───────── Stack ───────── */}
      {p.stack.length > 0 && (
        <section className="border-t border-line px-6 py-24 md:px-12">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
              <span style={{ color: p.accent }}>02</span> — Tech stack
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-line bg-panel px-6 py-3 text-xl transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:text-2xl"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* ───────── Next project ───────── */}
      <Link
        href={`/work/${next.slug}`}
        className="group relative block overflow-hidden border-t border-line px-6 py-24 md:px-12"
      >
        <div
          className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full opacity-0 blur-[120px] transition-opacity duration-700 group-hover:opacity-30"
          style={{ background: next.accent }}
        />
        <p className="relative font-mono text-xs uppercase tracking-[0.3em] text-muted">Next project</p>
        <div className="relative mt-6 flex items-center justify-between gap-8">
          <p className="text-5xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-3 md:text-8xl">
            {next.title} <span className="inline-block transition-transform duration-500 group-hover:translate-x-3">→</span>
          </p>
          {next.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={next.logo}
              alt=""
              className="hidden h-28 w-28 rounded-3xl border border-line transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 md:block"
            />
          )}
        </div>
      </Link>

      <Footer />
    </main>
  );
}
