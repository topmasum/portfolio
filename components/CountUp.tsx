"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

// Counts a number up from 0 when it scrolls into view.
// Accepts values like "490+", "97.64%", "1,220" — keeps the prefix/suffix and decimals.
export default function CountUp({ value, duration = 2 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  const match = value.match(/^(\D*)([\d,]*\.?\d+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const numText = match?.[2] ?? "";
  const suffix = match?.[3] ?? "";
  const target = parseFloat(numText.replace(/,/g, ""));
  const decimals = numText.includes(".") ? numText.split(".")[1].length : 0;
  const useCommas = numText.includes(",");

  const format = (n: number) => {
    const fixed = n.toFixed(decimals);
    const text = useCommas ? Number(fixed).toLocaleString("en-US", { minimumFractionDigits: decimals }) : fixed;
    return `${prefix}${text}${suffix}`;
  };

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !match || Number.isNaN(target) || prefersReducedMotion()) return;
      const counter = { n: 0 };
      el.textContent = format(0);
      gsap.to(counter, {
        n: target,
        duration,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => {
          el.textContent = format(counter.n);
        },
      });
    },
    { scope: ref }
  );

  // Server-rendered with the final value, so it's correct even without JavaScript.
  return <span ref={ref}>{value}</span>;
}
