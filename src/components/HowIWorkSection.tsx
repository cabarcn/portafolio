import type { Locale } from "../content/i18n";

export default function HowIWorkSection({ locale }: { locale: Locale }) {
  const title = locale === "es" ? "Cómo trabajo" : "How I work";

  const items =
    locale === "es"
      ? [
          "Parto entendiendo el problema de negocio y los datos disponibles.",
          "Diseño el modelo de datos antes de escribir código.",
          "Construyo pipelines ETL claros, reproducibles y auditables.",
          "Desarrollo APIs seguras y bien documentadas.",
          "Integro analítica e IA solo cuando agregan valor real.",
          "Optimizo para rendimiento, escalabilidad y mantenimiento.",
        ]
      : [
          "I start by understanding the business problem and available data.",
          "I design the data model before writing code.",
          "I build clear, reproducible and auditable ETL pipelines.",
          "I develop secure, well-documented APIs.",
          "I integrate analytics and AI only when they add real value.",
          "I optimize for performance, scalability and maintainability.",
        ];

  return (
    <section className="mt-10 rounded-2xl border border-zinc-700/50 bg-zinc-900/30 p-6">
      <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
        {title}
      </h2>

      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-zinc-200">
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </section>
  );
}
