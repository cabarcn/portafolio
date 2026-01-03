export type Locale = "en" | "es";

export interface CopySchema {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  profile: {
    label: string;
    body: string;
  };
  projects: {
    title: string;
    subtitle: string;
    placeholder: string;
  };
  contact: {
    title: string;
    subtitle: string;
    placeholder: string;
  };
}

export const copy: Record<Locale, CopySchema> = {
  en: {
    hero: {
      title: "Hi, I'm Cristopher — Data Engineer & Backend Developer.",
      subtitle:
        "Systems developer, websites, data modeling, ETL, data warehouses, APIs and AI integration.",
      description:
        "Data modeling · ETL · Data Warehouse · APIs · AI integration\n\n" +
        "I build reliable, scalable, business-oriented data systems.\n\n" +
        "I specialize in Data Engineering, Backend, and Cloud, designing ETL pipelines, data warehouses, APIs, and integrations that connect data, processes, and advanced analytics.\n\n" +
        "I focus on clarity, traceability, performance, and data-driven decision-making, applying technology to real-world problems.",
      ctaPrimary: "View projects",
      ctaSecondary: "Contact me",
    },
    profile: {
      label: "Profile",
      body: "Experience building modern web projects, cloud solutions, automation, data analysis, and collaborative work following software engineering best practices.",
    },
    projects: {
      title: "Projects",
      subtitle: "Coming soon: featured projects, stack, impact, and links.",
      placeholder: "Placeholder: project grid will go here.",
    },
    contact: {
      title: "Contact",
      subtitle: "Coming soon: email, LinkedIn, GitHub, and a contact form.",
      placeholder: "Placeholder: contact form will go here.",
    },
  },
  es: {
    hero: {
      title: "Hola, soy Cristopher — Data Engineer & Backend Developer.",
      subtitle:
        "Desarrollador de sistemas, aplicaciones web, plataformas de datos, APIs e integración de IA",
      description:
        "Modelamiento de datos · ETL · Data Warehouse · APIs · Integración de IA\n\n" +
        "Construyo sistemas de datos confiables, escalables y orientados al negocio.\n\n" +
        "Me especializo en Data Engineering, Backend y Cloud, diseñando pipelines ETL, data warehouses, APIs e integraciones que conectan datos, procesos y analítica avanzada.\n\n" +
        "Trabajo con foco en claridad, trazabilidad, rendimiento y toma de decisiones basada en datos, aplicando tecnología a problemas reales.",
      ctaPrimary: "Ver proyectos",
      ctaSecondary: "Contáctame",
    },
    profile: {
      label: "Perfil",
      body: "Experiencia en proyectos web modernos, cloud, automatización, análisis de datos y trabajo colaborativo bajo buenas prácticas de ingeniería de software.",
    },
    projects: {
      title: "Proyectos",
      subtitle: "Próximamente: proyectos destacados, stack, impacto y enlaces.",
      placeholder: "Placeholder: aquí irá el grid de proyectos.",
    },
    contact: {
      title: "Contacto",
      subtitle:
        "Próximamente: email, LinkedIn, GitHub y formulario de contacto.",
      placeholder: "Placeholder: aquí irá el formulario de contacto.",
    },
  },
};
