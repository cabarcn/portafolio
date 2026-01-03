import type { Locale } from "./i18n";

export type ProjectStatus = "mvp" | "prototype" | "in-progress" | "completed";
export type ProjectCategory =
  | "web"
  | "data"
  | "ml"
  | "cloud"
  | "hackathon"
  | "dw";

export interface Project {
  id: string;
  year: number;
  status: ProjectStatus;
  category: ProjectCategory;
  title: Record<Locale, string>;
  oneLiner: Record<Locale, string>;
  description: Record<Locale, string>;
  stack: string[];
  highlights: Record<Locale, string[]>;
  tags: string[];
  links?: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    id: "obra-viva",
    year: 2025,
    status: "mvp",
    category: "hackathon",
    title: { en: "Obra Viva", es: "Obra Viva" },
    oneLiner: {
      en: "Paperless safety workflows for construction sites — rapid MVP at CChC hackathon.",
      es: "Flujos de seguridad sin papeleo en obra — MVP rápido en hackatón CChC.",
    },
    description: {
      en: "Built during a focused hackathon to remove paper-based checks from construction workflows. Emphasized fast UX, offline-friendly forms and auditable events.",
      es: "Desarrollado en un hackatón para eliminar verificaciones en papel en obra. Enfocado en UX rápido, formularios offline y trazabilidad auditable.",
    },
    stack: ["React", "TypeScript", "PWA", "IndexedDB", "Node.js"],
    highlights: {
      en: [
        "Paperless checks with offline support and sync.",
        "Fast onboarding flow for site supervisors.",
        "Audit trail for compliance and traceability.",
      ],
      es: [
        "Verificaciones sin papel con soporte offline y sincronización.",
        "Onboarding rápido para supervisores.",
        "Trazabilidad y registro para cumplimiento.",
      ],
    },
    tags: ["pwa", "offline", "traceability"],
    links: [],
  },

  {
    id: "licitaia",
    year: 2025,
    status: "completed",
    category: "hackathon",
    title: { en: "LicitaIA", es: "LicitaIA" },
    oneLiner: {
      en: "AI-assisted procurement assistant — 1st place at “Municipios a la vanguardIA”.",
      es: "Asistente de licitaciones con IA — 1er lugar en “Municipios a la vanguardIA”.",
    },
    description: {
      en: "Proof-of-concept combining procurement datasets and NLP to surface opportunities and compliance risks. Delivered as an end-to-end demo with dashboards.",
      es: "PoC que combina datos de compras públicas y NLP para detectar oportunidades y riesgos de cumplimiento. Entregado como demo end-to-end con dashboards.",
    },
    stack: ["Python", "FastAPI", "PostgreSQL", "scikit-learn", "NLP"],
    highlights: {
      en: [
        "Integrated public procurement datasets and ML pipelines.",
        "NLP summarization to shorten tender documents for reviewers.",
        "Dashboard highlighting high-impact opportunities and risks.",
      ],
      es: [
        "Integración de datos de compras públicas y pipelines ML.",
        "Resúmenes con NLP para simplificar bases técnicas.",
        "Dashboard con oportunidades y riesgos críticos.",
      ],
    },
    tags: ["nlp", "public-procurement", "ml", "dashboard"],
    links: [],
  },

  {
    id: "casa-mia",
    year: 2025,
    status: "mvp",
    category: "hackathon",
    title: { en: "Casa mIA", es: "Casa mIA" },
    oneLiner: {
      en: "Assistive rehabilitation MVP for Teletón hackathon — therapists, patients and family progress.",
      es: "MVP de rehabilitación asistida para Hackatón Teletón — terapeutas, pacientes y familia.",
    },
    description: {
      en: "Functional MVP to support occupational therapists managing rehab plans, patients doing guided exercises at home, and families tracking progress with alerts.",
      es: "MVP funcional para que terapeutas gestionen rehabilitación, pacientes realicen ejercicios guiados en casa y familiares vean progreso con alertas.",
    },
    stack: ["React", "TypeScript", "Serverless", "Web Speech API"],
    highlights: {
      en: [
        "Guided exercise flows designed for home use.",
        "Role-based views: therapist, patient, family.",
        "Alerts and progress tracking to reduce drop-off.",
      ],
      es: [
        "Flujos guiados de ejercicios para uso en casa.",
        "Vistas por rol: terapeuta, paciente, familiar.",
        "Alertas y seguimiento de progreso para reducir abandono.",
      ],
    },
    tags: ["accessibility", "mvp", "health-tech"],
    links: [],
  },

  {
    id: "kapos",
    year: 2025,
    status: "in-progress",
    category: "web",
    title: { en: "KApos", es: "KApos" },
    oneLiner: {
      en: "Multi-tenant platform for partner acquisition and member subscriptions.",
      es: "Plataforma multi-tenant para captación y suscripciones de socios.",
    },
    description: {
      en: "Multi-tenant SaaS to manage acquisition, plans and subscriptions, with a focus on tenant isolation and scalable billing workflows.",
      es: "SaaS multi-tenant para gestionar captación, planes y suscripciones, con foco en aislamiento por tenant y facturación escalable.",
    },
    stack: ["Django", "DRF", "React", "TypeScript", "PostgreSQL"],
    highlights: {
      en: [
        "Tenant isolation and per-tenant configuration.",
        "Subscription lifecycle and plan management.",
        "Auth + permissions designed for multi-tenant security.",
      ],
      es: [
        "Aislamiento por tenant y configuración por cliente.",
        "Ciclo de vida de suscripciones y gestión de planes.",
        "Auth + permisos diseñados para seguridad multi-tenant.",
      ],
    },
    tags: ["saas", "multi-tenant", "subscriptions"],
    links: [],
  },

  {
    id: "dw-kapos",
    year: 2025,
    status: "completed",
    category: "dw",
    title: { en: "DW_KApos", es: "DW_KApos" },
    oneLiner: {
      en: "Python ETL + dimensional model in PostgreSQL to power KApos analytics.",
      es: "ETL en Python + modelo dimensional en PostgreSQL para analítica de KApos.",
    },
    description: {
      en: "ETL pipelines that transform transactional data into a dimensional warehouse optimized for cohorts, retention and funnel analysis.",
      es: "Pipelines ETL que transforman datos transaccionales en un warehouse dimensional optimizado para cohortes, retención y funnels.",
    },
    stack: ["Python", "PostgreSQL", "ETL", "Dimensional Modeling"],
    highlights: {
      en: [
        "Dimensional model designed for product metrics.",
        "ETL steps documented and reproducible.",
        "Ready for BI consumption (facts + dimensions).",
      ],
      es: [
        "Modelo dimensional diseñado para métricas de producto.",
        "ETL documentado y reproducible.",
        "Listo para consumo BI (hechos + dimensiones).",
      ],
    },
    tags: ["etl", "data-warehouse", "analytics"],
    links: [],
  },

  {
    id: "enmaskra2",
    year: 2025,
    status: "completed",
    category: "web",
    title: { en: "enMASKra2", es: "enMASKra2" },
    oneLiner: {
      en: "Secure and ethical Django platform for exclusive adult content commerce.",
      es: "Plataforma Django segura y ética para comercialización de contenido exclusivo para adultos.",
    },
    description: {
      en: "Role-based platform with secure workflows, PostgreSQL persistence and Scrum-driven delivery. Built with privacy and governance in mind.",
      es: "Plataforma por roles con flujos seguros, PostgreSQL y entrega bajo Scrum. Diseñada con foco en privacidad y gobernanza.",
    },
    stack: ["Django", "HTML/CSS", "JavaScript", "PostgreSQL", "Scrum"],
    highlights: {
      en: [
        "Role-based access and protected content flows.",
        "Admin-ready management for non-technical operators.",
        "Secure handling of user data and permissions.",
      ],
      es: [
        "Acceso por roles y flujos protegidos de contenido.",
        "Gestión admin pensada para operadores no técnicos.",
        "Manejo seguro de datos y permisos.",
      ],
    },
    tags: ["django", "security", "rbac"],
    links: [],
  },

  {
    id: "activacion-conceptos-regresion-lineal",
    year: 2025,
    status: "completed",
    category: "ml",
    title: {
      en: "Concept Activation & Linear Regression",
      es: "Activación de Conceptos y Regresión Lineal",
    },
    oneLiner: {
      en: "Educational ML project demonstrating a full linear regression workflow.",
      es: "Proyecto educativo de ML aplicando un flujo completo de regresión lineal.",
    },
    description: {
      en: "Learning-focused project with reproducible notebooks covering preprocessing, training, evaluation and interpretation of linear regression.",
      es: "Proyecto educativo con notebooks reproducibles: preprocesamiento, entrenamiento, evaluación e interpretación de regresión lineal.",
    },
    stack: ["Python", "Jupyter", "pandas", "scikit-learn"],
    highlights: {
      en: [
        "End-to-end workflow with clear explanations.",
        "Metrics + plots to interpret model behavior.",
        "Reusable notebook structure for study.",
      ],
      es: [
        "Flujo end-to-end con explicación clara.",
        "Métricas + gráficos para interpretar el modelo.",
        "Estructura reutilizable para estudio.",
      ],
    },
    tags: ["ml", "education", "linear-regression"],
    links: [],
  },

  {
    id: "aws-labs",
    year: 2025,
    status: "completed",
    category: "cloud",
    title: { en: "AWS Labs", es: "AWS Labs" },
    oneLiner: {
      en: "Hands-on case studies for VPC design, EC2/EBS and cost optimization.",
      es: "Casos prácticos de VPC, EC2/EBS y optimización de costos.",
    },
    description: {
      en: "Documented labs and runbooks covering networking, compute, storage and cost controls. Designed to be repeatable under budget constraints.",
      es: "Labs y runbooks documentados sobre redes, cómputo, almacenamiento y control de costos. Diseñados para repetirse bajo restricciones de presupuesto.",
    },
    stack: ["AWS", "VPC", "EC2", "EBS", "IAM"],
    highlights: {
      en: [
        "VPC topologies and subnet strategies.",
        "EBS provisioning, snapshots and sizing practices.",
        "Cost controls and operational runbooks.",
      ],
      es: [
        "Topologías VPC y estrategia de subredes.",
        "EBS: volúmenes, snapshots y dimensionamiento.",
        "Control de costos y runbooks operacionales.",
      ],
    },
    tags: ["aws", "networking", "cost-optimization"],
    links: [],
  },

  {
    id: "teatro-del-cerro",
    year: 2025,
    status: "completed",
    category: "web",
    title: { en: "Teatro del Cerro", es: "Teatro del Cerro" },
    oneLiner: {
      en: "Admin-friendly Django site for events, news and media galleries.",
      es: "Web Django administrable para eventos, noticias y galerías multimedia.",
    },
    description: {
      en: "Django + PostgreSQL site with an editor-friendly admin panel to manage featured events, news, interviews and contact messages.",
      es: "Sitio Django + PostgreSQL con panel admin amigable para gestionar eventos destacados, noticias, entrevistas y mensajes de contacto.",
    },
    stack: ["Django", "PostgreSQL", "Admin UX"],
    highlights: {
      en: [
        "Editable content with strong admin workflows.",
        "Models designed for non-technical operators.",
        "Structured sections: events, news, interviews, gallery.",
      ],
      es: [
        "Contenido editable con flujos admin sólidos.",
        "Modelos pensados para operadores no técnicos.",
        "Secciones: eventos, noticias, entrevistas, galería.",
      ],
    },
    tags: ["django", "postgresql", "cms"],
    links: [],
  },
];
