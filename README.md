# Portafolio — Christopher Zambrano

Portafolio personal de Ingeniería en Sistemas con enfoque en desarrollo web full-stack e integración de IA. Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4.

## Puesta en marcha

```bash
npm install
npm run dev      # http://localhost:3005
```

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con Turbopack en el puerto 3005 |
| `npm run build` | Build de producción (genera las páginas estáticas de cada proyecto) |
| `npm start` | Sirve el build de producción |
| `npm run lint` | ESLint (`eslint .` — `next lint` ya no existe en Next 16) |

## Estructura

```
app/
  layout.tsx            Metadatos, fuentes, JSON-LD, skip-link
  page.tsx              Portada: Hero → Proyectos → Habilidades → Sobre mí → Contacto
  globals.css           Sistema de diseño (tokens Tailwind v4 + modo oscuro)
  not-found.tsx         Página 404
  robots.ts / sitemap.ts
  proyectos/[slug]/     Detalle de cada proyecto (SSG)
components/             Header, Hero, Projects, Skills, About, Contact, Footer, Icons
data/
  site.ts               Configuración central (nombre, email, redes, navegación)
  skills.ts             Habilidades agrupadas por categoría y nivel
  projects.ts           Proyectos, con galería y puntos clave
types/index.ts          Tipos compartidos
scripts/                Utilidades de mantenimiento (optimización de imágenes)
```

## Personalización

Casi todo lo editable vive en `data/`:

- **`data/site.ts`** — nombre, rol, email, teléfono, ubicación y enlaces sociales.
- **`data/skills.ts`** — habilidades por grupo, con nivel (`avanzado`,
  `intermedio`, `iniciando`) y valor 1–100 para la barra de progreso.
- **`data/projects.ts`** — proyectos. `featured: true` los destaca; cada uno
  puede llevar `highlights` y una `gallery` de imágenes.

Para cambiar el dominio público, define `NEXT_PUBLIC_SITE_URL` en `.env.local`
(se usa en `sitemap.ts`, `robots.ts` y los metadatos de Open Graph).

## Modo oscuro

`next-themes` con la clase `dark` en `<html>`. Los colores están definidos como
variables CSS en `app/globals.css` (`:root` para claro, `.dark` para oscuro), de
modo que basta con usar `var(--color-*)` o las utilidades de Tailwind para
adaptarse al tema automáticamente.

## Imágenes

Las capturas de la galería de WordPress están optimizadas a WebP en
`public/images/projects/wordpress/optimized/`. Para regenerarlas:

```bash
node scripts/optimize-images.mjs
```

Los PNG originales se conservan como respaldo en `public/images/projects/wordpress/`.

## Despliegue

Pensado para Vercel: `npm run build` y publica. No olvides definir
`NEXT_PUBLIC_SITE_URL`.

## 🎨 Arquitectura UX/UI & Accesibilidad

### 1. Sistema de Diseño
* **Tokens CSS unificados:** Variables en `app/globals.css` (`:root` / `.dark`) para colores, radios, tipografías y animaciones, consumidas desde Tailwind v4 (`@theme`).
* **Modo claro/oscuro:** Implementado con `next-themes` usando la clase `dark` en `<html>`, con colores adaptados a cada tema y `theme-color` dinámico.
* **Tipografía optimizada:** `next/font` con `Inter` y `JetBrains Mono`, `display: "swap"` para evitar *Cumulative Layout Shift* (CLS).
* **Componentes reutilizables:** Utilidades CSS (`.container-page`, `.section`, `.card`, `.btn`, `.badge`) para mantener consistencia visual.

### 2. UX y Microinteracciones
* **Carga fluida:** Animaciones sutiles con `@keyframes` (`fade-up`, `fade-in`) y transiciones CSS para mejorar la percepción sin distraer.
* **Jerarquía clara:** Tipografía responsiva con `clamp()`, espaciado coherente y secciones bien estructuradas para guiar la lectura.
* **Feedback inmediato:** Estados hover/focus cuidados, gradientes para énfasis y detalles visuales que refuerzan la interactividad.

### 3. Accesibilidad (a11y)
* **Navegación por teclado:** `:focus-visible` con outline personalizado, y *skip-link* para saltar directamente al contenido principal (`#contenido`).
* **Semántica HTML:** Uso de elementos semánticos, etiquetas adecuadas y estructura accesible en toda la aplicación.
* **Movimiento reducido:** Soporte con `prefers-reduced-motion` para deshabilitar animaciones/transiciones cuando el usuario lo solicita.
* **Contraste adecuado:** Paleta cuidada para cumplir con WCAG AA en ambos temas.
* **Texto legible:** `text-size-adjust`, `antialiasing`, `text-rendering: optimizeLegibility` y selección de texto personalizada.

## 🛠️ Stack Técnico (Open Source Ecosystem)

* **Framework:** Next.js 16 (App Router, Server & Client Components)
* **Lenguaje:** TypeScript
* **Estilos & UI:** Tailwind CSS v4
* **Tematización:** `next-themes`
* **Iconografía:** Lucide React
* **Animaciones:** CSS nativas (optimizadas) con soporte a `prefers-reduced-motion`
* **Optimización UX:** `next/image` (imágenes responsivas y formatos WebP/AVIF), `next/font` (sin desplazamiento de layout)
* **SEO/Metadatos:** Metadata API, `robots.ts`, `sitemap.ts` y JSON-LD (Schema.org)
