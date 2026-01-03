import type { Locale } from "./i18n";
import type { Project, ProjectCategory, ProjectStatus } from "./projects";

export type ProjectsSort =
  | "recent" // year desc
  | "status" // completed > in-progress > mvp > prototype
  | "title"; // A-Z (según locale)

export type ProjectsFiltersState = {
  q: string;
  category: ProjectCategory | "all";
  status: ProjectStatus | "all";
  tags: string[];
  sort: ProjectsSort;
};

function includesNormalized(haystack: string, needle: string) {
  return haystack.toLowerCase().includes(needle.toLowerCase());
}

function statusRank(s: ProjectStatus) {
  // “más sólido” primero
  // completed > in-progress > mvp > prototype
  const map: Record<ProjectStatus, number> = {
    completed: 4,
    "in-progress": 3,
    mvp: 2,
    prototype: 1,
  };
  return map[s] ?? 0;
}

function sortProjects(list: Project[], locale: Locale, sort: ProjectsSort) {
  const copy = list.slice();

  if (sort === "title") {
    return copy.sort((a, b) => {
      const at = (a.title[locale] ?? a.title.en).toLowerCase();
      const bt = (b.title[locale] ?? b.title.en).toLowerCase();
      return at.localeCompare(bt);
    });
  }

  if (sort === "status") {
    return copy.sort((a, b) => {
      const d = statusRank(b.status) - statusRank(a.status);
      if (d !== 0) return d;
      return b.year - a.year;
    });
  }

  // recent (default)
  return copy.sort((a, b) => b.year - a.year);
}

export function filterProjects(
  projects: Project[],
  locale: Locale,
  f: ProjectsFiltersState
) {
  const q = f.q.trim();

  const filtered = projects.filter((p) => {
    if (f.category !== "all" && p.category !== f.category) return false;
    if (f.status !== "all" && p.status !== f.status) return false;

    if (f.tags.length > 0) {
      const hasAll = f.tags.every((t) => p.tags.includes(t));
      if (!hasAll) return false;
    }

    if (q.length > 0) {
      const title = p.title[locale] ?? p.title.en;
      const one = p.oneLiner[locale] ?? p.oneLiner.en;
      const desc = p.description[locale] ?? p.description.en;

      const blob = [
        title,
        one,
        desc,
        p.category,
        p.status,
        p.year.toString(),
        p.stack.join(" "),
        p.tags.join(" "),
      ].join(" | ");

      if (!includesNormalized(blob, q)) return false;
    }

    return true;
  });

  return sortProjects(filtered, locale, f.sort ?? "recent");
}
