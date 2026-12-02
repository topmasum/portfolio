"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import SectionTitle from "../SectionTitle";

// If NEXT_PUBLIC_FORMSPREE_ID is set (free at formspree.io), messages are sent there.
// Otherwise the form opens the visitor's email app addressed to site.email.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const input =
    "w-full border-b border-line bg-transparent py-4 text-lg outline-none transition-colors placeholder:text-muted/60 focus:border-cyan";

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-28 md:px-12 md:py-40">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet/15 blur-[120px]" />

      <div className="relative">
        <SectionTitle index="06" kicker="Contact" title="Let's build something." />

        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <p className="max-w-md text-lg leading-relaxed text-muted">
              Open to internships, junior developer and SQA roles, and research collaboration.
            </p>
            {site.email && (
              <a href={`mailto:${site.email}`} className="mt-8 block break-all text-xl underline-offset-8 hover:underline sm:text-2xl md:text-3xl">
                {site.email}
              </a>
            )}
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs uppercase tracking-[0.2em]">
              <a href={site.socials.github} target="_blank" rel="noreferrer" className="hover:text-cyan">
                GitHub ↗
              </a>
              <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan">
                LinkedIn ↗
              </a>
              <a href={site.socials.codeforces} target="_blank" rel="noreferrer" className="hover:text-cyan">
                Codeforces ↗
              </a>
              <a href={site.socials.codechef} target="_blank" rel="noreferrer" className="hover:text-cyan">
                CodeChef ↗
              </a>
            </div>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-2">
            <input name="name" required placeholder="Your name" className={input} />
            <input name="email" type="email" required placeholder="Your email" className={input} />
            <textarea name="message" required rows={4} placeholder="Your message" className={`${input} resize-none`} />
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-8 self-start rounded-full bg-fg px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] text-bg transition-colors hover:bg-cyan disabled:opacity-50"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            {status === "sent" && <p className="mt-4 text-sm text-cyan">Thanks — I&apos;ll get back to you soon.</p>}
            {status === "error" && <p className="mt-4 text-sm text-red-400">Something went wrong. Please try again.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
