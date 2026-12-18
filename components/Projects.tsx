"use client";

import { useMemo, useState } from "react";
import { allTechnologies, projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const [activeTech, setActiveTech] = useState<string>("Todos");

  const visibleProjects = useMemo(
    () =>
      activeTech === "Todos"
        ? projects
        : projects.filter((project) => project.technologies.includes(activeTech)),
    [activeTech]
  );

  return (
    <section id="proyectos" className="section scroll-mt-20">
      <div className="container-page">
        <div className="text-center">
          <h2 className="section-title">Proyectos</h2>
          <p className="section-subtitle mx-auto">
            Una selección de los proyectos que he desarrollado. Filtra por
            tecnología para ver lo que más te interese.
          </p>
        </div>

        {/* Filtros */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="Filtrar proyectos por tecnología"
        >
          {["Todos", ...allTechnologies].map((tech) => {
            const isActive = tech === activeTech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setActiveTech(tech)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-fg-muted)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} eager={index === 0} />
          ))}
        </div>

        {visibleProjects.length === 0 && (
          <p className="mt-12 text-center text-[var(--color-fg-muted)]">
            No hay proyectos con esa tecnología todavía.
          </p>
        )}
      </div>
    </section>
  );
}
