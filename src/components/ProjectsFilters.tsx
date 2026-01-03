import { useMemo } from "react";
import type { Locale } from "../content/i18n";
import type { ProjectsFiltersState } from "../content/projects-filter";
import type { ProjectCategory, ProjectStatus } from "../content/projects";

type Props = {
  locale: Locale;
  // No dependemos de allProjects aquí: recibimos el array por props.
  projects: {
    category: ProjectCategory;
    status: ProjectStatus;
    tags: string[];
  }[];
  value: ProjectsFiltersState;
  onChange: (next: ProjectsFiltersState) => void;
  onClear: () => void;
};

function Pill({
  active,
  children,
  onClick,
  title,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
  title?: string;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={[
        "rounded-full border px-3 py-1 text-xs transition",
        active
          ? "border-zinc-400/60 bg-zinc-900/70 text-zinc-100"
          : "border-zinc-700/60 bg-zinc-900/30 text-zinc-300 hover:bg-zinc-900/50",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

export default function ProjectsFilters({
  locale,
  projects,
  value,
  onChange,
  onClear,
}: Props) {
  const t = useMemo(() => {
    return locale === "es"
      ? {
          search: "Buscar",
          placeholder: "Ej: Django, PWA, ETL, AWS…",
          category: "Categoría",
          status: "Estado",
          tags: "Tags",
          all: "Todos",
          clear: "Limpiar",
          selected: "Seleccionados",
        }
      : {
          search: "Search",
          placeholder: "Ex: Django, PWA, ETL, AWS…",
          category: "Category",
          status: "Status",
          tags: "Tags",
          all: "All",
          clear: "Clear",
          selected: "Selected",
        };
  }, [locale]);

  const categories = useMemo(() => {
    const set = new Set<ProjectCategory>();
    projects.forEach((p) => set.add(p.category));
    return Array.from(set).sort();
  }, [projects]);

  const statuses = useMemo(() => {
    const set = new Set<ProjectStatus>();
    projects.forEach((p) => set.add(p.status));
    return Array.from(set).sort();
  }, [projects]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tags.forEach((tg) => set.add(tg)));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [projects]);

  const toggleTag = (tag: string) => {
    const next = value.tags.includes(tag)
      ? value.tags.filter((t) => t !== tag)
      : [...value.tags, tag];

    // Importante: preserva sort (y cualquier campo extra) con ...value
    onChange({ ...value, tags: next });
  };

  return (
    <div className="rounded-2xl border border-zinc-700/50 bg-zinc-900/40 p-5 backdrop-blur">
      {/* Search */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex-1">
          <label className="text-xs text-zinc-400">{t.search}</label>
          <input
            value={value.q}
            onChange={(e) => onChange({ ...value, q: e.target.value })}
            placeholder={t.placeholder}
            className="mt-2 w-full rounded-xl border border-zinc-700/60 bg-zinc-950/40 px-4 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-zinc-500/70"
          />
        </div>

        <div className="md:pt-6">
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center rounded-xl border border-zinc-700/60 bg-zinc-950/40 px-4 py-2 text-sm text-zinc-100 hover:bg-zinc-900/60"
          >
            {t.clear}
          </button>
        </div>
      </div>

      {/* Category + Status */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div>
          <div className="text-xs text-zinc-400">{t.category}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Pill
              active={value.category === "all"}
              onClick={() => onChange({ ...value, category: "all" })}
            >
              {t.all}
            </Pill>
            {categories.map((c) => (
              <Pill
                key={c}
                active={value.category === c}
                onClick={() => onChange({ ...value, category: c })}
              >
                {c}
              </Pill>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs text-zinc-400">{t.status}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Pill
              active={value.status === "all"}
              onClick={() => onChange({ ...value, status: "all" })}
            >
              {t.all}
            </Pill>
            {statuses.map((s) => (
              <Pill
                key={s}
                active={value.status === s}
                onClick={() => onChange({ ...value, status: s })}
              >
                {s}
              </Pill>
            ))}
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="mt-5">
        <div className="flex items-center justify-between">
          <div className="text-xs text-zinc-400">{t.tags}</div>
          {value.tags.length > 0 && (
            <div className="text-xs text-zinc-500">
              {t.selected}: {value.tags.length}
            </div>
          )}
        </div>

        <div className="mt-2 flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <Pill
              key={tag}
              active={value.tags.includes(tag)}
              onClick={() => toggleTag(tag)}
              title={`#${tag}`}
            >
              #{tag}
            </Pill>
          ))}
        </div>
      </div>
    </div>
  );
}
