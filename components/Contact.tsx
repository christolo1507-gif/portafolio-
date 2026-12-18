import { siteConfig } from "@/data/site";
import { MailIcon, PhoneIcon, socialIcons } from "./Icons";

export default function Contact() {
  return (
    <section id="contacto" className="section scroll-mt-20 bg-[var(--color-bg-soft)]">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-brand)]">
            Contacto
          </p>
          <h2 className="section-title mt-3">¿Tienes un proyecto en mente?</h2>
          <p className="section-subtitle mx-auto">
            Cuéntame qué necesitas. Respondo en menos de 24 horas y siempre
            con una propuesta concreta.
          </p>

          {/* Email y teléfono */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex w-full max-w-sm items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3.5 text-left transition-all duration-200 hover:border-[var(--color-brand)] hover:shadow-lg hover:shadow-[var(--color-brand)]/10"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-brand-soft)] text-[var(--color-brand)]">
                <MailIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs text-[var(--color-fg-subtle)]">
                  Escríbeme a
                </span>
                <span className="block font-medium">{siteConfig.email}</span>
              </span>
            </a>

            {siteConfig.phone && (
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="inline-flex w-full max-w-sm items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3.5 text-left transition-all duration-200 hover:border-[var(--color-brand)] hover:shadow-lg hover:shadow-[var(--color-brand)]/10"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-brand-soft)] text-[var(--color-brand)]">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-[var(--color-fg-subtle)]">
                    Llámame al
                  </span>
                  <span className="block font-medium">{siteConfig.phone}</span>
                </span>
              </a>
            )}
          </div>

          {/* Redes sociales */}
          <div className="mt-8 flex items-center justify-center gap-3">
            {siteConfig.socials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={
                    social.href.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-fg-muted)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
                  aria-label={social.label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
