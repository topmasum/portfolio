"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const HeroScene = dynamic(() => import("../three/HeroScene"), { ssr: false });

export default function Hero() {
  const [role, setRole] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRole((r) => (r + 1) % site.roles.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative h-[100svh] min-h-[600px] overflow-hidden">
      {/* soft colour wash behind the 3D */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(139,92,246,0.18),transparent_60%),radial-gradient(ellipse_at_30%_70%,rgba(94,242,255,0.10),transparent_55%)]" />
      <div className="absolute inset-0">
        <HeroScene />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />

      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-end px-6 pb-14 md:px-12 md:pb-16">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Portfolio — {site.location}</p>

        <h1 className="mt-4 text-[17vw] font-semibold leading-[0.85] tracking-tighter md:text-[11vw]">
          {site.firstName}
          <br />
          <span className="glow-text font-serif font-normal italic">{site.lastName}</span>
        </h1>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="h-9 overflow-hidden text-2xl md:text-3xl">
            <span key={role} className="inline-block animate-rise">
              {site.roles[role]}
            </span>
          </p>
          <div className="pointer-events-auto flex gap-3">
            <a
              href="/#work"
              className="rounded-full bg-fg px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-bg transition-colors hover:bg-cyan"
            >
              View work
            </a>
            <a
              href={site.cvPath}
              download
              className="rounded-full border border-white/25 px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:border-cyan hover:text-cyan"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Scroll</span>
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-cyan to-transparent" />
      </div>
    </section>
  );
}
