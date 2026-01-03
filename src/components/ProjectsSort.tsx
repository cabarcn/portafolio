import type { Locale } from "../content/i18n";
import type { ProjectsSort } from "../content/projects-filter";

type Props = {
  locale: Locale;
  value: ProjectsSort;
  onChange: (v: ProjectsSort) => void;
};

export default function ProjectsSort({ locale, value, onChange }: Props) {
  const label = locale === "es" ? "Ordenar" : "Sort";
  const options =
    locale === "es"
      ? [
          { v: "recent" as const, t: "Más reciente" },
          { v: "status" as const, t: "Por estado" },
          { v: "title" as const, t: "Por título (A-Z)" },
        ]
      : [
          { v: "recent" as const, t: "Most recent" },
          { v: "status" as const, t: "By status" },
          { v: "title" as const, t: "By title (A-Z)" },
        ];

  return (
    <div className="flex items-center justify-end gap-3">
      <span className="text-sm text-zinc-400">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as ProjectsSort)}
        className="rounded-xl border border-zinc-700/60 bg-zinc-950/40 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-zinc-500/70"
      >
        {options.map((o) => (
          <option key={o.v} value={o.v}>
            {o.t}
          </option>
        ))}
      </select>
    </div>
  );
}
