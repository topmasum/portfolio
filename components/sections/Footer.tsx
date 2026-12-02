import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-10 md:px-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {site.name}. Built with Next.js & Three.js.
        </p>
        <div className="flex gap-6 font-mono text-xs uppercase tracking-[0.2em]">
          <a href={site.socials.github} target="_blank" rel="noreferrer" className="text-muted hover:text-fg">
            GitHub
          </a>
          <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-fg">
            LinkedIn
          </a>
          <a href="/#top" className="text-muted hover:text-fg">
            Back to top ↑
          </a>
        </div>
      </div>
      <p className="mt-10 select-none whitespace-nowrap text-center text-[10vw] font-semibold uppercase leading-none tracking-tighter text-white/[0.05]">
        {site.name}
      </p>
    </footer>
  );
}
