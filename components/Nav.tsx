"use client";

import { useState } from "react";
import { site } from "@/data/site";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#research", label: "Research" },
  { href: "/#activities", label: "Activities" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 mix-blend-difference md:px-12">
        <a href="/#top" className="font-serif text-2xl italic">
          {site.monogram}
        </a>
        <nav className="hidden gap-8 font-mono text-xs uppercase tracking-[0.2em] md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="opacity-70 transition-opacity hover:opacity-100">
              {l.label}
            </a>
          ))}
        </nav>
        <button
          onClick={() => setOpen(true)}
          className="font-mono text-xs uppercase tracking-[0.2em] md:hidden"
          aria-label="Open menu"
        >
          Menu
        </button>
      </header>

      {/* Fullscreen mobile menu */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col justify-between bg-bg p-6 transition-transform duration-500 md:hidden ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between">
          <span className="font-serif text-2xl italic">{site.monogram}</span>
          <button onClick={() => setOpen(false)} className="font-mono text-xs uppercase tracking-[0.2em]">
            Close
          </button>
        </div>
        <nav className="flex flex-col gap-2">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-5xl font-semibold">
              <span className="mr-3 font-mono text-sm text-muted">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <span className="font-mono text-xs text-muted">{site.location}</span>
      </div>
    </>
  );
}
