"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import ProjectCard from "../ProjectCard";
import SectionTitle from "../SectionTitle";

const RADIUS = 480; // px distance of each card from the ring's centre

// Desktop: the section pins and scrolling rotates a CSS-3D ring of project cards.
// Phones / reduced motion: a normal card grid.
export default function Work() {
  const section = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [isRing, setIsRing] = useState(false);
  const n = projects.length;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => setIsRing(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (!isRing || !section.current || !ring.current) return;

      gsap.to(ring.current, {
        rotateY: -360 * ((n - 1) / n),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${window.innerHeight * n}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (counter.current) {
              const i = Math.round(self.progress * (n - 1));
              counter.current.textContent = String(i + 1).padStart(2, "0");
            }
          },
        },
      });

      // gentle tilt toward the mouse
      const tiltX = gsap.quickTo(ring.current.parentElement, "rotateX", { duration: 0.8, ease: "power3" });
      const onMove = (e: PointerEvent) => tiltX(-((e.clientY / window.innerHeight) * 2 - 1) * 5);
      window.addEventListener("pointermove", onMove);
      return () => window.removeEventListener("pointermove", onMove);
    },
    { dependencies: [isRing], scope: section, revertOnUpdate: true }
  );

  if (!isRing) {
    return (
      <section id="work" className="px-6 py-28 md:px-12">
        <SectionTitle index="02" kicker="Selected work" title="Things I've built." />
        <div className="grid justify-items-center gap-6 sm:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="work" ref={section} className="relative h-screen overflow-hidden">
      {/* background glow + orbit line */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/15 blur-[140px]" />
      <div className="pointer-events-none absolute left-1/2 top-[78%] h-[180px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-cyan/25" />

      <div className="pointer-events-none absolute left-12 top-28 z-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
          <span className="text-cyan">02</span> — Selected work
        </p>
        <h2 className="mt-4 text-6xl font-semibold tracking-tight">Things I&apos;ve built.</h2>
      </div>

      {/* 3D stage */}
      <div className="absolute inset-0 flex items-center justify-center pt-16 [perspective:2000px]">
        <div className="[transform-style:preserve-3d]">
          <div ref={ring} className="relative h-[400px] w-[320px] [transform-style:preserve-3d]">
            {projects.map((p, i) => (
              <div
                key={p.slug}
                className="absolute inset-0 [backface-visibility:hidden]"
                style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(${RADIUS}px)` }}
              >
                <ProjectCard project={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-10 right-12 z-10 font-mono text-sm text-muted">
        <span ref={counter} className="text-fg">
          01
        </span>{" "}
        / {String(n).padStart(2, "0")}
      </div>
      <p className="pointer-events-none absolute bottom-10 left-12 z-10 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
        Scroll to rotate · click a card
      </p>
    </section>
  );
}
