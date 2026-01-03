import type { Locale } from "./i18n";

export type SkillGroupId = "fullstack" | "data" | "cloud" | "practices";

export type SkillGroup = {
  id: SkillGroupId;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "fullstack",
    title: { es: "Full-Stack", en: "Full-Stack" },
    summary: {
      es: "Desarrollo web end-to-end con foco en calidad, UI limpia y APIs mantenibles.",
      en: "End-to-end web development focused on quality, clean UI and maintainable APIs.",
    },
    items: [
      "React",
      "TypeScript",
      "Vite",
      "Django",
      "DRF",
      "PostgreSQL",
      "HTML/CSS",
      "REST APIs",
    ],
  },
  {
    id: "data",
    title: { es: "Data & Analytics", en: "Data & Analytics" },
    summary: {
      es: "ETL y modelado para analítica: transformar datos transaccionales en métricas útiles.",
      en: "ETL and modeling for analytics: turning transactional data into useful metrics.",
    },
    items: [
      "Python",
      "ETL",
      "Dimensional Modeling",
      "SQL",
      "pandas",
      "scikit-learn",
      "Data Warehouse",
      "BI-ready datasets",
    ],
  },
  {
    id: "cloud",
    title: { es: "Cloud", en: "Cloud" },
    summary: {
      es: "Fundamentos sólidos en arquitectura y operación en AWS, con foco en costo/seguridad.",
      en: "Strong AWS fundamentals with emphasis on cost and security.",
    },
    items: ["AWS", "VPC", "EC2", "EBS", "IAM", "Networking", "Cost controls"],
  },
  {
    id: "practices",
    title: { es: "Buenas prácticas", en: "Practices" },
    summary: {
      es: "Trabajo ordenado y entregable: Scrum, documentación y trazabilidad.",
      en: "Delivery-oriented work: Scrum, documentation and traceability.",
    },
    items: ["Scrum", "Git/GitHub", "Documentation", "RBAC", "Security mindset"],
  },
];
