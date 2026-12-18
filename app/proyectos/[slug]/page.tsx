import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProject, projects } from "@/data/projects";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectGallery from "@/components/ProjectGallery";
import {
  ArrowLeftIcon,
  CheckIcon,
  CodeIcon,
  ExternalLinkIcon,
} from "@/components/Icons";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Proyecto no encontrado" };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      images: [{ url: project.image, alt: project.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <Header />
      <main id="contenido" className="pt-8">
        <article className="container-page max-w-4xl pb-20">
          {/* Volver */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-brand)]"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Volver al inicio
          </Link>

          {/* Cabecera */}
          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-2">
              {project.year && <span className="badge">{project.year}</span>}
              {project.role && (
                <span className="badge">{project.role}</span>
              )}
            </div>

            <h1 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              {project.title}
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-[var(--color-fg-muted)]">
              {project.description}
            </p>
          </header>

          {/* Galería / Imagen principal */}
          <ProjectGallery
            images={
              project.gallery && project.gallery.length > 0
                ? project.gallery
                : [{ src: project.image, alt: project.imageAlt }]
            }
            title={project.title}
          />

          {/* Descripción */}
          <p className="mt-10 text-pretty text-base leading-[1.8] text-[var(--color-fg-muted)]">
            {project.content}
          </p>

          {/* Puntos clave */}
          {project.highlights && project.highlights.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-semibold tracking-tight">
                Puntos clave
              </h2>
              <ul className="mt-5 space-y-3">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand)]" />
                    <span className="text-[var(--color-fg-muted)]">{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Tecnologías */}
          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">
              Tecnologías
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech} className="badge">
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          {/* Enlaces */}
          {(project.demoUrl || project.repoUrl) && (
            <div className="mt-10 flex flex-wrap gap-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLinkIcon className="h-4 w-4" />
                  Ver demo en vivo
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <CodeIcon className="h-4 w-4" />
                  Ver código
                </a>
              )}
            </div>
          )}

          {/* Galería se muestra arriba si existe */}

          {/* Siguiente proyecto */}
          <nav
            aria-label="Navegación entre proyectos"
            className="mt-16 border-t border-[var(--color-border)] pt-8"
          >
            <Link
              href={`/proyectos/${nextProject.slug}`}
              className="group flex items-center justify-between gap-4 rounded-xl border border-[var(--color-border)] p-5 transition-all duration-200 hover:border-[var(--color-brand)]"
            >
              <span>
                <span className="block text-xs uppercase tracking-widest text-[var(--color-fg-subtle)]">
                  Siguiente proyecto
                </span>
                <span className="mt-1 block font-medium transition-colors group-hover:text-[var(--color-brand)]">
                  {nextProject.title}
                </span>
              </span>
              <ArrowLeftIcon className="h-5 w-5 shrink-0 rotate-180 text-[var(--color-fg-subtle)] transition-colors group-hover:text-[var(--color-brand)]" />
            </Link>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
