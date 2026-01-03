import type { Locale } from "../content/i18n";

type TimelineItem = {
  year: string;
  title: { es: string; en: string };
  subtitle: { es: string; en: string };
  tags: string[];
};

const ITEMS: TimelineItem[] = [
  {
    year: "2025",
    title: {
      es: "Bootcamp Data Engineer",
      en: "Data Engineer Bootcamp",
    },
    subtitle: {
      es: "ETL, SQL avanzado, modelamiento dimensional y Data Warehouse orientado a analítica.",
      en: "ETL, advanced SQL, dimensional modeling and analytics-focused data warehouses.",
    },
    tags: ["ETL", "SQL", "Dimensional Modeling", "Data Warehouse"],
  },
  {
    year: "2025",
    title: {
      es: "🥇 LicitaIA (Proyecto ganador)",
      en: "🥇 LicitaIA (Winning project)",
    },
    subtitle: {
      es: "IA aplicada a licitaciones: extracción de insights, riesgos y oportunidades con demo end-to-end.",
      en: "AI for public procurement: surfacing insights, risks and opportunities with an end-to-end demo.",
    },
    tags: ["AI", "NLP", "Data", "Demo"],
  },
  {
    year: "2025",
    title: {
      es: "DW_KApos (Data Warehouse)",
      en: "DW_KApos (Data Warehouse)",
    },
    subtitle: {
      es: "Modelo estrella + pipelines ETL en Python/PostgreSQL listos para consumo BI (cohortes, funnels, retención).",
      en: "Star schema + Python/PostgreSQL ETL pipelines ready for BI (cohorts, funnels, retention).",
    },
    tags: ["Python", "PostgreSQL", "Star Schema", "BI-ready"],
  },
  {
    year: "2025",
    title: {
      es: "KApos (Backend + Data platform)",
      en: "KApos (Backend + Data platform)",
    },
    subtitle: {
      es: "Backend con APIs y diseño orientado a datos, integrable con analítica y crecimiento futuro.",
      en: "Backend APIs with data-oriented design, ready for analytics and future growth.",
    },
    tags: ["Django", "DRF", "APIs", "Data-driven"],
  },
  {
    year: "2025",
    title: {
      es: "Obra Viva (Hackathon seguridad)",
      en: "Obra Viva (Safety hackathon)",
    },
    subtitle: {
      es: "Trazabilidad y control en terreno: digitalización de procesos y enfoque en auditoría operativa.",
      en: "Traceability and field control: digitized workflows with operational auditability in mind.",
    },
    tags: ["Traceability", "Workflows", "MVP", "Construction"],
  },
];

function SectionTitle({ locale }: { locale: Locale }) {
  return (
    <div>
      <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
        {locale === "es" ? "Experiencia & Hitos" : "Experience & Milestones"}
      </h2>
      <p className="mt-2 text-zinc-300">
        {locale === "es"
          ? "Un resumen rápido de los momentos que mejor definen mi enfoque en Data Engineering y Backend."
          : "A quick snapshot of the milestones that best represent my Data Engineering and Backend focus."}
      </p>
    </div>
  );
}

export default function ExperienceTimeline({ locale }: { locale: Locale }) {
  return (
    <section className="mt-10">
      <SectionTitle locale={locale} />

      {/* Timeline */}
      <div className="mt-6 rounded-2xl border border-zinc-700/50 bg-zinc-900/30 p-6 backdrop-blur">
        <ol className="relative border-l border-zinc-800/60 pl-6">
          {ITEMS.map((item, idx) => {
            const title = locale === "es" ? item.title.es : item.title.en;
            const subtitle =
              locale === "es" ? item.subtitle.es : item.subtitle.en;

            return (
              <li key={`${item.year}-${idx}`} className="mb-8 last:mb-0">
                {/* Dot */}
                <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full border border-zinc-700/60 bg-zinc-950/70" />

                {/* Header */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs uppercase tracking-wide text-zinc-400">
                    {item.year}
                  </span>
                  <span className="text-sm font-semibold text-zinc-100">
                    {title}
                  </span>
                </div>

                {/* Body */}
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {subtitle}
                </p>

                {/* Tags */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span
                      key={`${item.year}-${t}`}
                      className="rounded-full border border-zinc-700/40 bg-zinc-950/30 px-2 py-0.5 text-xs text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
