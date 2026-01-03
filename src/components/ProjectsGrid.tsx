import { Link } from "react-router-dom";
import type { Locale } from "../content/i18n";
import { projects as allProjects, type Project } from "../content/projects";

interface ProjectsGridProps {
  locale: Locale;
  projects?: Project[];
}

function statusLabel(status: string, locale: Locale) {
  const es: Record<string, string> = {
    completed: "Completado",
    "in-progress": "En progreso",
    mvp: "MVP",
    prototype: "Prototipo",
  };

  const en: Record<string, string> = {
    completed: "Completed",
    "in-progress": "In progress",
    mvp: "MVP",
    prototype: "Prototype",
  };

  const map = locale === "es" ? es : en;
  return map[status] ?? status;
}

function categoryLabel(category: string) {
  const map: Record<string, string> = {
    web: "Web",
    data: "Data",
    ml: "ML",
    cloud: "Cloud",
    hackathon: "Hackathon",
    dw: "DW",
  };
  return map[category] ?? category;
}

export default function ProjectsGrid({ locale, projects }: ProjectsGridProps) {
  // Siempre ordenado y estable (aunque venga filtrado)
  const list = (projects ?? allProjects)
    .slice()
    .sort((a, b) => b.year - a.year);

  const openExternal = (href: string) => {
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {list.map((p) => {
        const stackVisible = p.stack.slice(0, 6);
        const stackRemaining = Math.max(
          0,
          p.stack.length - stackVisible.length
        );
        const highlights = p.highlights[locale]?.slice(0, 3) ?? [];

        const statusClass =
          p.status === "completed"
            ? "border-emerald-500/40 text-emerald-400"
            : p.status === "in-progress"
            ? "border-amber-500/40 text-amber-400"
            : p.status === "mvp"
            ? "border-sky-500/40 text-sky-400"
            : "border-zinc-700/60 text-zinc-300";

        return (
          <Link
            key={p.id}
            to={`/projects/${p.id}`}
            className="group block focus:outline-none"
            aria-label={`${p.title[locale]} (${p.year})`}
          >
            <article className="relative h-full rounded-2xl border border-zinc-700/50 bg-zinc-900/40 p-6 backdrop-blur transition hover:border-zinc-500/60 hover:bg-zinc-900/55 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-zinc-400/40">
              <header className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-semibold text-zinc-100">
                    {p.title[locale]}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-zinc-400">
                    <span
                      className={`rounded-full border px-2 py-0.5 text-xs uppercase tracking-wide ${statusClass}`}
                      title={p.status}
                    >
                      {statusLabel(p.status, locale)}
                    </span>

                    <span className="text-xs text-zinc-400">{p.year}</span>
                  </div>
                </div>

                <span className="shrink-0 rounded-full border border-zinc-700/60 px-2 py-0.5 text-xs uppercase tracking-wide text-zinc-200">
                  {categoryLabel(p.category)}
                </span>
              </header>

              <p className="mt-4 text-sm font-semibold text-zinc-200">
                {p.oneLiner[locale]}
              </p>

              <hr className="my-4 border-zinc-800/60" />

              <div className="flex flex-wrap items-center gap-2">
                {stackVisible.map((s) => (
                  <span
                    key={`${p.id}-stack-${s}`}
                    className="rounded-full border border-zinc-700/40 bg-zinc-800/50 px-2 py-0.5 text-xs text-zinc-300"
                  >
                    {s}
                  </span>
                ))}

                {stackRemaining > 0 && (
                  <span className="rounded-full border border-zinc-700/30 bg-zinc-800/40 px-2 py-0.5 text-xs text-zinc-300">
                    +{stackRemaining}
                  </span>
                )}
              </div>

              {highlights.length > 0 && (
                <ul className="mt-4 ml-5 list-disc text-sm text-zinc-300">
                  {highlights.map((h, idx) => (
                    <li key={`${p.id}-h-${idx}`}>{h}</li>
                  ))}
                </ul>
              )}

              {/* Links externos: evita doble navegación con Link padre */}
              {p.links?.length ? (
                <div className="mt-4 flex flex-wrap gap-3">
                  {p.links.map((ln) => (
                    <button
                      key={`${p.id}-${ln.href}`}
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        openExternal(ln.href);
                      }}
                      className="rounded px-2 py-1 text-sm text-zinc-200/90 hover:underline"
                    >
                      {ln.label}
                    </button>
                  ))}
                </div>
              ) : null}

              <div className="pointer-events-none mt-5 flex items-center justify-end">
                <span className="text-xs text-zinc-400 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  {locale === "es" ? "Ver detalle →" : "View details →"}
                </span>
              </div>
            </article>
          </Link>
        );
      })}
    </div>
  );
}
