import Link from "next/link";
import { siteConfig } from "@/data/site";
import { featuredProjects } from "@/data/projects";
import { ArrowRightIcon, MapPinIcon, SparkIcon } from "./Icons";

const techStack = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Python",
  "Firebase",
  "WordPress",
  "Ollama",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Fondo decorativo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[var(--color-brand)] opacity-[0.12] blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[var(--color-accent)] opacity-[0.10] blur-3xl" />
        <div className="grid-noise absolute inset-0 opacity-40" />
      </div>

      <div className="container-page flex min-h-[calc(100vh-4rem)] flex-col justify-center py-20 sm:py-24">
        <div className="max-w-3xl">
          {/* Disponibilidad */}
          <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1.5 text-sm text-[var(--color-fg-muted)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {siteConfig.availability}
          </p>

          {/* Titular */}
          <h1
            className="animate-fade-up mt-6 text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            Hola, soy{" "}
            <span className="bg-gradient-brand">{siteConfig.name}</span>
          </h1>

          <p
            className="animate-fade-up mt-4 text-xl font-medium text-[var(--color-fg-muted)] sm:text-2xl"
            style={{ animationDelay: "160ms" }}
          >
            {siteConfig.role}
          </p>

          <p
            className="animate-fade-up mt-5 max-w-xl text-pretty text-base leading-relaxed text-[var(--color-fg-muted)] sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            {siteConfig.tagline}
          </p>

          {/* Acciones */}
          <div
            className="animate-fade-up mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "320ms" }}
          >
            <Link href="#proyectos" className="btn btn-primary">
              Ver mis proyectos
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link href="#contacto" className="btn btn-outline">
              Hablemos
            </Link>
          </div>

          {/* Ubicación */}
          <p
            className="animate-fade-up mt-7 flex items-center gap-2 text-sm text-[var(--color-fg-subtle)]"
            style={{ animationDelay: "400ms" }}
          >
            <MapPinIcon className="h-4 w-4" />
            {siteConfig.location}
          </p>
        </div>

        {/* Stack de tecnologías */}
        <div
          className="animate-fade-up mt-16 border-t border-[var(--color-border)] pt-8"
          style={{ animationDelay: "480ms" }}
        >
          <p className="flex items-center gap-2 text-sm font-medium text-[var(--color-fg-subtle)]">
            <SparkIcon className="h-4 w-4" />
            Herramientas que uso a diario
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <li key={tech} className="badge">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Contador de proyectos */}
        <p
          className="animate-fade-up mt-8 text-sm text-[var(--color-fg-subtle)]"
          style={{ animationDelay: "560ms" }}
        >
          {featuredProjects.length} proyectos destacados publicados
        </p>
      </div>
    </section>
  );
}
