import { siteConfig } from "@/data/site";
import { CodeIcon, CheckIcon } from "./Icons";

const highlights = [
  "Ingeniería en Sistemas — Universidad Bicentenaria de Aragua (formación culminada, en espera de título).",
  "Certificado en IA Aplicada a la Ingeniería — IFAGER, 2026.",
  "Enfoque en UX/UI y desarrollo frontend.",
  "Experiencia con React, Next.js y TypeScript.",
  "Backend con Python, APIs, Firebase y Google Apps Script.",
  "Desarrollo y configuración de sitios web con WordPress.",
  "Inglés A2: lectura técnica y documentación.",
];

export default function About() {
  return (
    <section id="sobre-mi" className="section scroll-mt-20">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* Texto */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-brand)]">
              Sobre mí
            </p>
            <h2 className="section-title mt-3">
              Construyo software que resuelve problemas reales
            </h2>

            <div className="mt-6 space-y-4 text-[var(--color-fg-muted)]">
              <p>
                Soy {siteConfig.name}, Ingeniero en Sistemas enfocado en
                desarrollo web full-stack e integración de IA. Me interesa
                convertir problemas reales en soluciones claras, mantenibles y
                con una buena experiencia de usuario.
              </p>
              <p>
                Trabajo con React, Next.js y TypeScript en el frontend, y con
                Python, APIs, Firebase y Google Apps Script en el backend y la
                automatización. También desarrollo y configuro sitios web con
                WordPress.
              </p>
              <p>
                He participado en proyectos como un chatbot para comercio
                electrónico y una aplicación de gestión de pagos para una
                institución educativa, integrando Docker, Ollama, Firebase e
                inteligencia artificial.
              </p>
              <p>
                Me enfoco en el detalle: la usabilidad, la accesibilidad, el
                rendimiento y el código que el siguiente desarrollador pueda
                entender sin problema.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contacto" className="btn btn-primary">
                Trabajemos juntos
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="btn btn-outline"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          {/* Tarjeta lateral */}
          <div className="card self-start p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-brand-soft)] text-[var(--color-brand)]">
                <CodeIcon className="h-6 w-6" />
              </span>
              <div>
                <p className="font-semibold">{siteConfig.name}</p>
                <p className="text-sm text-[var(--color-fg-muted)]">
                  {siteConfig.role}
                </p>
              </div>
            </div>

            <ul className="mt-7 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand)]" />
                  <span className="text-sm leading-relaxed text-[var(--color-fg-muted)]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
