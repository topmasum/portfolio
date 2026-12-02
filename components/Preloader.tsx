"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/data/site";

// Short intro screen: counter to 100, then slides away.
// Shown once per browser session; skipped for reduced-motion users.
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("km-preloaded") === "1";
    } catch {}
    if (seen || prefersReducedMotion()) {
      setDone(true);
      return;
    }

    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem("km-preloaded", "1");
        } catch {}
        setDone(true);
      },
    });
    tl.to(counter, {
      v: 100,
      duration: 1.4,
      ease: "power2.inOut",
      onUpdate: () => setCount(Math.round(counter.v)),
    }).to(root.current, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "+=0.15");

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[90] flex flex-col justify-between bg-bg p-6 md:p-10">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted">{site.name} — Portfolio</span>
      <div className="flex items-end justify-between">
        <span className="font-serif text-6xl italic md:text-8xl">{site.monogram}</span>
        <span className="font-mono text-6xl tabular-nums md:text-8xl">{count}</span>
      </div>
      <div className="h-px w-full bg-line">
        <div className="h-px bg-cyan" style={{ width: `${count}%` }} />
      </div>
    </div>
  );
}
