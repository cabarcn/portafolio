import type { Locale } from "../content/i18n";
import { skillGroups } from "../content/skills";

type Props = {
  locale: Locale;
};

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-zinc-700/40 bg-zinc-950/30 px-3 py-1 text-xs text-zinc-200">
      {children}
    </span>
  );
}

export default function SkillsSection({ locale }: Props) {
  return (
    <section className="mt-14" id="skills">
      <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
        {locale === "es" ? "Skills" : "Skills"}
      </h2>
      <p className="mt-2 text-zinc-300">
        {locale === "es"
          ? "Tecnologías y prácticas con las que he trabajado en proyectos reales."
          : "Technologies and practices I’ve used in real projects."}
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {skillGroups.map((g) => (
          <article
            key={g.id}
            className="rounded-2xl border border-zinc-700/50 bg-zinc-900/40 p-6 backdrop-blur"
          >
            <h3 className="text-base font-semibold text-zinc-100">
              {g.title[locale]}
            </h3>
            <p className="mt-2 text-sm text-zinc-300">{g.summary[locale]}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <Pill key={`${g.id}-${it}`}>{it}</Pill>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
