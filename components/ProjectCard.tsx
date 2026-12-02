import type { Project } from "@/data/site";

// Plain <a> (not next/link) because this card is also rendered inside the
// 3D ring, which lives in a separate React root without Next's router.
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <a
      href={`/work/${project.slug}`}
      className="group relative flex h-full min-h-[400px] w-full max-w-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-line bg-panel/90 p-6 text-fg backdrop-blur-sm transition-colors hover:border-white/25"
      style={{ backfaceVisibility: "hidden", boxShadow: `0 0 60px -20px ${project.accent}` }}
    >
      {/* glow blob */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
        style={{ background: project.accent }}
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")}</span>
          {project.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.logo} alt={`${project.title} logo`} className="h-11 w-11 rounded-xl border border-line" />
          )}
        </div>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: project.accent }}>
          {project.category}
        </p>
        <h3 className="mt-2 text-3xl font-semibold leading-tight">{project.title}</h3>
        <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-muted">{project.summary}</p>
      </div>
      <div className="relative">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <span key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted">
              {s}
            </span>
          ))}
        </div>
        <span className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em]">
          View project <span className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </a>
  );
}
