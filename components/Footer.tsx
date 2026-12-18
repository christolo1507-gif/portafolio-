import { siteConfig } from "@/data/site";
import { MapPinIcon, socialIcons } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="container-page grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-2">
          <p className="font-semibold tracking-tight">{siteConfig.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--color-fg-muted)]">
            {siteConfig.role}. {siteConfig.tagline}
          </p>
          <p className="mt-5 flex items-center gap-1.5 text-sm text-[var(--color-fg-subtle)]">
            <MapPinIcon className="h-4 w-4" />
            {siteConfig.location}
          </p>
        </div>

        {/* Navegación */}
        <nav aria-label="Navegación del footer">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--color-fg-muted)]">
            Página
          </h2>
          <ul className="mt-4 space-y-2.5">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={`/${item.href}`}
                  className="text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-brand)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social */}
        <nav aria-label="Enlaces sociales">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--color-fg-muted)]">
            Conectar
          </h2>
          <ul className="mt-4 space-y-2.5">
            {siteConfig.socials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={
                      social.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-brand)]"
                  >
                    <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                    {social.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Copyright */}
      <div className="border-t border-[var(--color-border)] py-6">
        <div className="container-page flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
          <p className="text-sm text-[var(--color-fg-subtle)]">
            © {new Date().getFullYear()} {siteConfig.name}. Todos los derechos
            reservados.
          </p>
          <p className="text-xs text-[var(--color-fg-subtle)]">
            Construido con Next.js · React · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
