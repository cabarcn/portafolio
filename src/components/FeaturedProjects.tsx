import { Link } from "react-router-dom";
import type { Locale } from "../content/i18n";

type FeaturedProject = {
  id: string;
  title: { es: string; en: string };
  description: { es: string; en: string };
  tags: string[];
  badge: { es: string; en: string };
};

const FEATURED: FeaturedProject[] = [
  {
    id: "licitaia",
    title: {
      es: "LicitaIA — Proyecto ganador",
      en: "LicitaIA — Winning project",
    },
    badge: {
      es: "🥇 Hackathon ganador",
      en: "🥇 Hackathon winner",
    },
    description: {
      es: "Solución de IA aplicada a licitaciones públicas: análisis de datos, NLP y visualización de oportunidades y riesgos en un flujo end-to-end.",
      en: "AI solution for public procurement: data analysis, NLP and dashboards to surface opportunities and risks end-to-end.",
    },
    tags: ["AI", "NLP", "Data", "Hackathon"],
  },
  {
    id: "dw-kapos",
    title: {
      es: "DW_KApos — Data Warehouse",
      en: "DW_KApos — Data Warehouse",
    },
    badge: {
      es: "Backend & Data",
      en: "Backend & Data",
    },
    description: {
      es: "Diseño de Data Warehouse con modelo estrella, pipelines ETL en Python/PostgreSQL y estructura lista para BI (cohortes, funnels, retención).",
      en: "Star-schema data warehouse with Python/PostgreSQL ETL pipelines, ready for BI (cohorts, funnels, retention).",
    },
    tags: ["ETL", "SQL", "Dimensional Modeling", "BI"],
  },
];

export default function FeaturedProjects({ locale }: { locale: Locale }) {
  return (
    <section className="mt-16">
      <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
        {locale === "es" ? "Proyectos destacados" : "Featured projects"}
      </h2>

      <p className="mt-2 max-w-2xl text-zinc-300">
        {locale === "es"
          ? "Una selección de proyectos que representan mejor mi enfoque en backend, datos e ingeniería."
          : "A curated selection of projects that best represent my backend and data engineering focus."}
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {FEATURED.map((p) => {
          const title = locale === "es" ? p.title.es : p.title.en;
          const desc = locale === "es" ? p.description.es : p.description.en;
          const badge = locale === "es" ? p.badge.es : p.badge.en;

          return (
            <Link
              key={p.id}
              to={`/projects/${p.id}`}
              className="group rounded-2xl border border-zinc-700/50 bg-zinc-900/40 p-6 backdrop-blur transition hover:border-zinc-500/60 hover:-translate-y-0.5"
            >
              <div className="mb-2 inline-flex items-center rounded-full border border-zinc-700/60 bg-zinc-950/40 px-3 py-1 text-xs text-zinc-200">
                {badge}
              </div>

              <h3 className="mt-2 text-lg font-semibold text-zinc-100">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {desc}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={`${p.id}-${t}`}
                    className="rounded-full border border-zinc-700/40 bg-zinc-950/30 px-2 py-0.5 text-xs text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 text-right text-xs text-zinc-400 opacity-0 transition group-hover:opacity-100">
                {locale === "es" ? "Ver proyecto →" : "View project →"}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
