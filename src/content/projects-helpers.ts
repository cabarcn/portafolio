import type { Project } from "./projects";

export function getProjectById(projects: Project[], id: string) {
  return projects.find((p) => p.id === id) ?? null;
}

export function getRelatedProjects(
  projects: Project[],
  current: Project,
  max = 4
) {
  const sameCategory = projects
    .filter((p) => p.id !== current.id && p.category === current.category)
    .sort((a, b) => b.year - a.year);

  if (sameCategory.length >= max) return sameCategory.slice(0, max);

  const fallback = projects
    .filter((p) => p.id !== current.id && p.category !== current.category)
    .sort((a, b) => b.year - a.year);

  return [...sameCategory, ...fallback].slice(0, max);
}

export function statusLabel(status: Project["status"]) {
  switch (status) {
    case "mvp":
      return "MVP";
    case "prototype":
      return "Prototype";
    case "in-progress":
      return "In progress";
    case "completed":
      return "Completed";
    default:
      return status;
  }
}

export function categoryLabel(category: Project["category"]) {
  switch (category) {
    case "web":
      return "Web";
    case "data":
      return "Data";
    case "ml":
      return "ML";
    case "cloud":
      return "Cloud";
    case "hackathon":
      return "Hackathon";
    case "dw":
      return "Data Warehouse";
    default:
      return category;
  }
}
