import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import type { Locale } from "../content/i18n";
import { projects } from "../content/projects";
import {
  categoryLabel,
  getProjectById,
  getRelatedProjects,
  statusLabel,
} from "../content/projects-helpers";

type Props = {
  locale: Locale;
};

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-zinc-700/60 bg-zinc-900/40 px-3 py-1 text-xs text-zinc-200">
      {children}
    </span>
  );
}

export default function ProjectDetail({ locale }: Props) {
  const { id } = useParams();

  const project = useMemo(() => {
    if (!id) return null;
    return getProjectById(projects, id);
  }, [id]);

  const related = useMemo(() => {
    if (!project) return [];
    return getRelatedProjects(projects, project, 4);
  }, [project]);

  // SEO básico
  useEffect(() => {
    if (!project) return;
    const title = project.title[locale] ?? project.title.en;
    document.title = `${title} | Cristopher Abarca`;
  }, [project, locale]);

  // Estado no encontrado
  if (!project) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="rounded-2xl border border-zinc-700/50 bg-zinc-900/40 p-6">
          <h1 className="text-xl font-semibold text-zinc-100">
            {locale === "es" ? "Proyecto no encontrado" : "Project not found"}
          </h1>
          <p className="mt-2 text-sm text-zinc-300">
            {locale === "es"
              ? "El proyecto no existe o el enlace es incorrecto."
              : "The project does not exist or the link is invalid."}
          </p>

          <div className="mt-5">
            <Link
              to="/?section=projects"
              className="inline-flex items-center rounded-xl border border-zinc-700/60 bg-zinc-950/40 px-4 py-2 text-sm text-zinc-100 hover:bg-zinc-900/60"
            >
              ← {locale === "es" ? "Volver a proyectos" : "Back to projects"}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const title = project.title[locale] ?? project.title.en;
  const oneLiner = project.oneLiner[locale] ?? project.oneLiner.en;
  const description = project.description[locale] ?? project.description.en;
  const highlights = project.highlights[locale] ?? project.highlights.en ?? [];

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      {/* Back */}
      <div className="mb-6">
        <Link
          to="/?section=projects"
          className="inline-flex items-center text-sm text-zinc-300 hover:text-zinc-100"
        >
          ← {locale === "es" ? "Volver" : "Back"}
        </Link>
      </div>

      {/* Header */}
      <header className="rounded-2xl border border-zinc-700/50 bg-zinc-900/40 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{project.year}</Badge>
          <Badge>{statusLabel(project.status)}</Badge>
          <Badge>{categoryLabel(project.category)}</Badge>
        </div>

        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-100">
          {title}
        </h1>

        <p className="mt-2 text-sm text-zinc-300">{oneLiner}</p>

        <p className="mt-4 text-sm leading-relaxed text-zinc-200">
          {description}
        </p>

        {/* Links */}
        {project.links?.length ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {project.links.map((l) => (
              <a
                key={`${project.id}-${l.href}`}
                href={l.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center rounded-xl border border-zinc-700/60 bg-zinc-950/40 px-4 py-2 text-sm text-zinc-100 hover:bg-zinc-900/60"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-6 text-xs text-zinc-400">
            {locale === "es"
              ? "Links por publicar (repo / demo / docs)."
              : "Links coming soon (repo / demo / docs)."}
          </div>
        )}
      </header>

      {/* Content */}
      <div className="mt-8 grid gap-6">
        {/* Highlights */}
        <article className="rounded-2xl border border-zinc-700/50 bg-zinc-900/30 p-6">
          <h2 className="text-base font-semibold text-zinc-100">Highlights</h2>

          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-zinc-200">
            {highlights.map((h, idx) => (
              <li key={`${project.id}-h-${idx}`}>{h}</li>
            ))}
          </ul>
        </article>

        {/* Stack + Tags */}
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-zinc-700/50 bg-zinc-900/30 p-6">
            <h2 className="text-base font-semibold text-zinc-100">Stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <Badge key={`${project.id}-s-${s}`}>{s}</Badge>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-zinc-700/50 bg-zinc-900/30 p-6">
            <h2 className="text-base font-semibold text-zinc-100">
              {locale === "es" ? "Tags" : "Tags"}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <Badge key={`${project.id}-t-${t}`}>#{t}</Badge>
              ))}
            </div>
          </article>
        </div>

        {/* Related projects */}
        {related.length > 0 && (
          <article className="rounded-2xl border border-zinc-700/50 bg-zinc-900/30 p-6">
            <h2 className="text-base font-semibold text-zinc-100">
              {locale === "es" ? "Otros proyectos" : "Other projects"}
            </h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {related.map((p) => {
                const t = p.title[locale] ?? p.title.en;
                const o = p.oneLiner[locale] ?? p.oneLiner.en;

                return (
                  <Link
                    key={p.id}
                    to={`/projects/${p.id}`}
                    className="rounded-2xl border border-zinc-700/50 bg-zinc-950/30 p-4 transition hover:bg-zinc-900/40 focus-visible:ring-2 focus-visible:ring-zinc-400/40"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>{p.year}</Badge>
                      <Badge>{statusLabel(p.status)}</Badge>
                      <Badge>{categoryLabel(p.category)}</Badge>
                    </div>
                    <div className="mt-3 text-sm font-semibold text-zinc-100">
                      {t}
                    </div>
                    <div className="mt-1 text-xs text-zinc-300">{o}</div>
                  </Link>
                );
              })}
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
