import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";
import { ArrowRightIcon } from "./Icons";

export default function ProjectCard({
  project,
  eager = false,
}: {
  project: Project;
  /** La primera tarjeta visible es el elemento LCP de la portada. */
  eager?: boolean;
}) {
  return (
    <article className="group h-full">
      <Link
        href={`/proyectos/${project.slug}`}
        className="card flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-brand)] hover:shadow-xl hover:shadow-[var(--color-brand)]/10"
      >
        {/* Portada */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-surface-2)]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {project.year && (
            <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {project.year}
            </span>
          )}
        </div>

        {/* Contenido */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-[var(--color-brand)]">
            {project.title}
          </h3>

          <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-fg-muted)]">
            {project.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <li key={tech} className="badge">
                {tech}
              </li>
            ))}
          </ul>

          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand)]">
            Ver proyecto
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </article>
  );
}
