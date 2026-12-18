"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { siteConfig } from "@/data/site";
import {
  CloseIcon,
  MenuIcon,
  MoonIcon,
  socialIcons,
  SunIcon,
} from "./Icons";

/** Suscripción vacía: solo sirve para saber si estamos en el cliente. */
const emptySubscribe = () => () => {};

/** `true` en el navegador, `false` durante el render del servidor. */
function useIsHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/** `true` cuando la página está desplazada más de 12px. */
function useScrolled() {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("scroll", onChange, { passive: true });
      return () => window.removeEventListener("scroll", onChange);
    },
    () => window.scrollY > 12,
    () => false
  );
}

export default function Header() {
  const [activeSection, setActiveSection] = useState<string>("");
  // El menú se ancla a la ruta en la que se abrió: si cambia el pathname
  // (navegación), se cierra solo, sin necesidad de un efecto.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsHydrated();
  const scrolled = useScrolled();

  const menuOpen = menuPath === pathname;

  // Scroll spy: marca el enlace de la sección visible
  useEffect(() => {
    const sections = siteConfig.nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting && entry.intersectionRatio > 0.15)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActiveSection(visible.target.id);
          return;
        }

        // Fallback: si ninguna sección está claramente visible (ej. al final),
        // marcar la última cuyo top ya haya pasado
        const scrollPosition = window.scrollY + window.innerHeight / 2;
        let currentId = "";
        sections.forEach((section) => {
          if (section.offsetTop <= scrollPosition) {
            currentId = section.id;
          }
        });
        if (currentId) setActiveSection(currentId);
      },
      { rootMargin: "-35% 0px -40% 0px", threshold: [0.1, 0.25, 0.4, 0.6, 0.8, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  // Bloquea el scroll del body mientras el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isHome = pathname === "/";

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[var(--color-bg)]/80 backdrop-blur-md border-b border-[var(--color-border)]"
          : "bg-transparent"
      }`}
    >
      <nav
        className="container-page flex h-16 items-center justify-between gap-4"
        aria-label="Navegación principal"
      >
        <Link
          href="/"
          className="font-semibold tracking-tight text-lg shrink-0"
          aria-label={`${siteConfig.name} — inicio`}
        >
          <span className="bg-gradient-brand">{"{ }"}</span>{" "}
          <span className="hidden sm:inline">{siteConfig.name}</span>
          <span className="sm:hidden">CZ</span>
        </Link>

        {/* Navegación de escritorio */}
        <ul className="hidden md:flex items-center gap-1">
          {siteConfig.nav.map((item) => {
            const isActive = isHome && activeSection === item.href.slice(1);
            return (
              <li key={item.href}>
                <Link
                  href={isHome ? item.href : `/${item.href}`}
                  className={`nav-link rounded-lg px-3 py-2 text-sm ${
                    isActive ? "is-active" : "text-[var(--color-fg-muted)]"
                  }`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          {/* Enlaces sociales */}
          <div className="hidden sm:flex items-center gap-0.5">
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
                  className="rounded-lg p-2 text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-2)]"
                  aria-label={social.label}
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              );
            })}
          </div>

          {/* Toggle de tema */}
          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className="rounded-lg p-2 text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-2)]"
            aria-label={
              mounted && resolvedTheme === "dark"
                ? "Cambiar a tema claro"
                : "Cambiar a tema oscuro"
            }
          >
            {mounted && resolvedTheme === "dark" ? (
              <SunIcon className="h-4.5 w-4.5" />
            ) : (
              <MoonIcon className="h-4.5 w-4.5" />
            )}
          </button>

          {/* Botón de menú móvil */}
          <button
            type="button"
            onClick={() => setMenuPath(menuOpen ? null : pathname)}
            className="rounded-lg p-2 text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-2)] md:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Panel del menú móvil */}
      <div
        id="menu-movil"
        className={`overflow-hidden border-[var(--color-border)] bg-[var(--color-bg)] transition-[max-height,opacity] duration-300 md:hidden ${
          menuOpen ? "max-h-96 border-t opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="container-page flex flex-col gap-1 py-4">
          {siteConfig.nav.map((item) => {
            const isActive = isHome && activeSection === item.href.slice(1);
            return (
              <li key={item.href}>
                <Link
                  href={isHome ? item.href : `/${item.href}`}
                  onClick={() => setMenuPath(null)}
                  className={`nav-link block rounded-lg px-3 py-2.5 text-sm ${
                    isActive ? "is-active" : "text-[var(--color-fg-muted)]"
                  }`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li className="mt-2 flex items-center gap-2 border-t border-[var(--color-border)] pt-4 sm:hidden">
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
                  className="rounded-lg p-2 text-[var(--color-fg-muted)] hover:text-[var(--color-brand)]"
                  aria-label={social.label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </li>
        </ul>
      </div>
    </header>
  );
}
