"use client";

import { useState } from "react";
import { site } from "@/data/site";

// Transparent cut-out photo standing in front of a glowing orb.
export default function Photo() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-panel">
      {/* glow + orbit ring behind the photo */}
      <div className="pointer-events-none absolute left-1/2 top-[42%] h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.55),rgba(94,242,255,0.18)_45%,transparent_70%)] blur-2xl transition-opacity duration-700 group-hover:opacity-90" />
      <div className="pointer-events-none absolute left-1/2 top-[40%] h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/30" />
      {/* faint grid floor */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:linear-gradient(to_top,black,transparent_70%)]" />

      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={site.photo}
          alt={`Photo of ${site.name}`}
          onError={() => setFailed(true)}
          className="absolute inset-x-0 bottom-0 mx-auto h-[92%] w-auto max-w-none object-contain object-bottom drop-shadow-[0_0_40px_rgba(139,92,246,0.35)] transition-transform duration-700 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-serif text-8xl italic text-muted">
          {site.monogram}
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-bg/80 to-transparent" />
      <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
        {site.location}
      </span>
    </div>
  );
}
