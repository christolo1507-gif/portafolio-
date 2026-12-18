export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Descripción corta para la tarjeta del grid (una línea). */
  description: string;
  /** Texto largo de la página de detalle. */
  content: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  demoUrl?: string;
  repoUrl?: string;
  /** Rol played, e.g. "Desarrollador Full Stack". */
  role?: string;
  year?: string;
  /** Los proyectos destacados se muestran primero. */
  featured?: boolean;
  /** Puntos clave del proyecto, listados en la página de detalle. */
  highlights?: string[];
  gallery?: GalleryImage[];
}

export type SkillLevel = "avanzado" | "intermedio" | "iniciando";

export interface Skill {
  name: string;
  level: SkillLevel;
  /** 1-100, usado para la barra de progreso. */
  value: number;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export type SocialIcon = "github" | "linkedin" | "mail" | "globe";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

export interface SiteConfig {
  name: string;
  role: string;
  tagline: string;
  /** Cambia este valor con tu email real. */
  email: string;
  phone?: string;
  location: string;
  availability: string;
  socials: SocialLink[];
  nav: { label: string; href: string }[];
}
