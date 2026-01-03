import { useCallback, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import LanguageToggle, { type Locale } from "../components/LanguageToggle";
import TopHeroBanner from "../components/TopHeroBanner";
import HeroSection from "../components/HeroSection";

import HowIWorkSection from "../components/HowIWorkSection";
import ExperienceTimeline from "../components/ExperienceTimeline";
import FeaturedProjects from "../components/FeaturedProjects";

import ProfileCard from "../components/ProfileCard";
import SkillsSection from "../components/SkillsSection";

import ProjectsGrid from "../components/ProjectsGrid";
import ProjectsFilters from "../components/ProjectsFilters";
import ProjectsSort from "../components/ProjectsSort";

import ContactCard from "../components/ContactCard";

import { copy } from "../content/i18n";
import { projects as allProjects } from "../content/projects";
import {
  filterProjects,
  type ProjectsFiltersState,
} from "../content/projects-filter";

type Props = {
  locale: Locale;
  setLocale: (l: Locale) => void;
};

export default function Home({ locale, setLocale }: Props) {
  // i18n copy
  const t = useMemo(() => copy[locale], [locale]);

  // router helpers
  const location = useLocation();
  const navigate = useNavigate();

  /**
   * Scroll helper:
   * - busca el elemento por id
   * - hace scroll suave y lo alinea arriba
   */
  const scrollToId = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  /**
   * SEO básico: actualiza title por idioma.
   * (Más adelante podemos agregar meta tags OG para LinkedIn.)
   */
  useEffect(() => {
    document.title =
      locale === "es"
        ? "Cristopher Abarca | Portafolio"
        : "Cristopher Abarca | Portfolio";
  }, [locale]);

  /**
   * Soporta scroll por:
   * - query: ?section=projects
   * - hash: #projects
   */
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const section = params.get("section");

    if (section) {
      // espera un tick para asegurar render completo antes de scroll
      setTimeout(() => scrollToId(section), 0);
      return;
    }

    const hash = location.hash?.replace("#", "");
    if (hash) setTimeout(() => scrollToId(hash), 0);
  }, [location.search, location.hash, scrollToId]);

  /**
   * A.2.5/A.2.5.1: lee filtros + sort desde URL
   * Esto permite compartir enlaces con filtros activos.
   */
  const filters = useMemo<ProjectsFiltersState>(() => {
    const params = new URLSearchParams(location.search);

    const q = params.get("q") ?? "";
    const category =
      (params.get("cat") as ProjectsFiltersState["category"]) ?? "all";
    const status =
      (params.get("status") as ProjectsFiltersState["status"]) ?? "all";

    const tags = (params.get("tags") ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const sort =
      (params.get("sort") as ProjectsFiltersState["sort"]) ?? "recent";

    return {
      q,
      category: category || "all",
      status: status || "all",
      tags,
      sort: sort || "recent",
    };
  }, [location.search]);

  /**
   * Actualiza URL cuando cambian filtros/sort
   * - preserva section si venías desde detalle (mejor UX)
   * - fuerza section=projects al filtrar, para que el usuario quede “en contexto”
   */
  const setFilters = useCallback(
    (next: ProjectsFiltersState) => {
      const params = new URLSearchParams(location.search);

      // preserva section si existiera
      const section = params.get("section");

      // limpia
      params.delete("q");
      params.delete("cat");
      params.delete("status");
      params.delete("tags");
      params.delete("sort");
      params.delete("section");

      // al filtrar, quedamos en projects
      params.set("section", section ?? "projects");

      if (next.q.trim()) params.set("q", next.q.trim());
      if (next.category !== "all") params.set("cat", next.category);
      if (next.status !== "all") params.set("status", next.status);
      if (next.tags.length > 0) params.set("tags", next.tags.join(","));

      // sort: solo guardamos si no es el default
      if (next.sort && next.sort !== "recent") params.set("sort", next.sort);

      navigate({ pathname: "/", search: params.toString() }, { replace: true });

      // auto-scroll al área de proyectos para ver resultados
      setTimeout(() => scrollToId("projects"), 0);
    },
    [location.search, navigate, scrollToId]
  );

  /**
   * Limpia filtros pero mantiene section=projects para que no “salte” a otro lado.
   */
  const clearFilters = useCallback(() => {
    navigate({ pathname: "/", search: "section=projects" }, { replace: true });
    setTimeout(() => scrollToId("projects"), 0);
  }, [navigate, scrollToId]);

  /**
   * Lista final: filterProjects aplica filtro + orden (según filters.sort).
   */
  const filteredProjects = useMemo(() => {
    return filterProjects(allProjects, locale, filters);
  }, [filters, locale]);

  /**
   * Etiqueta de resultados (ES/EN).
   */
  const resultsLabel = useMemo(() => {
    const n = filteredProjects.length;
    if (locale === "es") return `${n} resultado${n === 1 ? "" : "s"}`;
    return `${n} result${n === 1 ? "" : "s"}`;
  }, [filteredProjects.length, locale]);

  return (
    <>
      {/* Banner superior con animación + CTA "Explorar" (debe bajar al inicio del contenido) */}
      <TopHeroBanner locale={locale} onExplore={() => scrollToId("intro")} />

      {/* Toggle flotante: compacto (sin barra ancha detrás) */}
      <div className="sticky top-4 z-30 mx-auto flex max-w-5xl justify-end px-6 pointer-events-none">
        <div className="pointer-events-auto">
          <LanguageToggle value={locale} onChange={setLocale} />
        </div>
      </div>

      <main className="relative min-h-screen px-6 py-16">
        {/* Ancla para Explore (baja al inicio del contenido principal) */}
        <div id="intro" className="scroll-mt-24" />

        <section className="mx-auto max-w-5xl">
          {/* Hero largo (queda como estaba antes) */}
          <HeroSection
            hero={t.hero}
            onPrimaryClick={() => scrollToId("projects")}
            onSecondaryClick={() => scrollToId("contact")}
          />

          {/* Diferenciador fuerte: cómo trabajas */}
          <HowIWorkSection locale={locale} />

          {/* Experiencia (hackatones + bootcamp + foco backend/data) */}
          <ExperienceTimeline locale={locale} />

          {/* Perfil */}
          <div className="mt-10">
            <ProfileCard label={t.profile.label} body={t.profile.body} />
          </div>

          {/* Skills */}
          <div className="mt-10">
            <SkillsSection locale={locale} />
          </div>

          {/* Destacados (DW + Hackathon ganador) */}
          <FeaturedProjects locale={locale} />

          {/* ===================== */}
          {/* Projects (SOLO proyectos) */}
          {/* ===================== */}
          <section id="projects" className="mt-16 scroll-mt-24">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
                  {t.projects.title}
                </h2>
                <p className="mt-2 text-zinc-300">{t.projects.subtitle}</p>
              </div>

              {/* Desktop: results + sort */}
              <div className="hidden md:flex items-center gap-4">
                <div className="text-sm text-zinc-400">{resultsLabel}</div>
                <ProjectsSort
                  locale={locale}
                  value={filters.sort}
                  onChange={(v) => setFilters({ ...filters, sort: v })}
                />
              </div>
            </div>

            {/* Filters */}
            <div className="mt-6">
              <ProjectsFilters
                locale={locale}
                projects={allProjects}
                value={filters}
                onChange={setFilters}
                onClear={clearFilters}
              />
            </div>

            {/* Mobile: results + sort */}
            <div className="mt-4 md:hidden flex flex-col gap-3">
              <div className="text-sm text-zinc-400">{resultsLabel}</div>
              <ProjectsSort
                locale={locale}
                value={filters.sort}
                onChange={(v) => setFilters({ ...filters, sort: v })}
              />
            </div>

            {/* Grid */}
            <div className="mt-6">
              <ProjectsGrid locale={locale} projects={filteredProjects} />
            </div>

            {/* Empty state */}
            {filteredProjects.length === 0 && (
              <div className="mt-6 rounded-2xl border border-zinc-700/50 bg-zinc-900/30 p-6 text-sm text-zinc-300">
                {locale === "es" ? (
                  <>
                    <div className="font-semibold text-zinc-100">
                      No hay resultados con esos filtros.
                    </div>
                    <div className="mt-1 text-zinc-300">
                      Prueba ajustar la búsqueda, cambiar categoría/estado, o
                      limpiar todo.
                    </div>
                  </>
                ) : (
                  <>
                    <div className="font-semibold text-zinc-100">
                      No results for these filters.
                    </div>
                    <div className="mt-1 text-zinc-300">
                      Try changing the search, category/status, or clear all.
                    </div>
                  </>
                )}
              </div>
            )}
          </section>

          {/* Contact */}
          <section id="contact" className="mt-16 scroll-mt-24">
            <ContactCard
              locale={locale}
              email="cristopher.abarca.navarro@gmail.com"
              linkedinUrl="www.linkedin.com/in/cabarcan"
              githubUrl="https://github.com/cabarcn"
              cvUrl="/cv/cv Cristopher Abarca.pdf"
              locationLabel="Santiago, Chile"
              availabilityLabel={
                locale === "es"
                  ? "Remoto / Presencial / Híbrido"
                  : "Remote / In-person / Hybrid"
              }
            />
          </section>
        </section>
      </main>
    </>
  );
}
