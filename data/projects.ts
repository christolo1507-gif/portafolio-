import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "faro-inmobiliario",
    title: "Faro Inmobiliario",
    description:
      "Plataforma inmobiliaria con catálogo de agencias, mapa interactivo, analítica por barrio y panel de gestión.",
    content:
      "Aplicación web inmobiliaria desarrollada con Next.js, TypeScript, React, HTML5 y Tailwind CSS, desplegada en contenedores con Docker. Incluye un portal público con filtros avanzados de propiedades, búsqueda geográfica en mapa interactivo, analítica de precios por barrio, ficha detallada con entorno cercano y verificación documental (Pasaporte Inmobiliario), además de un panel privado para agencias con gestión de inventario, red compartida de co-broker y calculadora de presupuesto notarial.",
    image: "/images/projects/faro-inmobiliario/faro-01.webp",
    imageAlt:
      "Vista principal del portal Faro Inmobiliario con catálogo y filtros de propiedades",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "HTML5",
      "Tailwind CSS",
      "Docker",
    ],
    role: "Desarrollador Full Stack",
    year: "2026",
    featured: true,
    highlights: [
      "Catálogo público con filtros por inmobiliaria, tipo de propiedad, operación, precio y fecha",
      "Búsqueda en mapa interactivo con marcadores geográficos y puntos de interés por zona",
      "Analítica de mercado por barrio con métricas de precio por m² y rangos estadísticos",
      "Ficha de inmueble con galería, Pasaporte Inmobiliario de validación documental y contacto",
      "Panel privado de agencias con gestión de inventario, red compartida (co-broker) y login",
      "Calculadora de presupuesto notarial con estrategias de comisión, desglose y modo agente",
    ],
    gallery: [
      {
        src: "/images/projects/faro-inmobiliario/faro-01.webp",
        alt: "Página principal de Faro Inmobiliario con filtros de búsqueda y accesos rápidos",
      },
      {
        src: "/images/projects/faro-inmobiliario/faro-02.webp",
        alt: "Listado de propiedades en catálogo con precio, tipo de inmueble e inmobiliaria",
      },
      {
        src: "/images/projects/faro-inmobiliario/faro-03.webp",
        alt: "Búsqueda de propiedades en mapa interactivo con filtros por tipo, operación y precio",
      },
      {
        src: "/images/projects/faro-inmobiliario/faro-04.webp",
        alt: "Módulo de mercado por barrio con métricas de precio por m² y comparativa",
      },
      {
        src: "/images/projects/faro-inmobiliario/faro-05.webp",
        alt: "Ficha de detalle de propiedad con galería, características y formulario de contacto",
      },
      {
        src: "/images/projects/faro-inmobiliario/faro-06.webp",
        alt: "Mapa de zona y puntos de interés cercanos en servicios, educación y transporte",
      },
      {
        src: "/images/projects/faro-inmobiliario/faro-07.webp",
        alt: "Pasaporte Inmobiliario con niveles de validación catastral y documental",
      },
      {
        src: "/images/projects/faro-inmobiliario/faro-08.webp",
        alt: "Panel de administración para agencias con tabla de inventario de inmuebles",
      },
      {
        src: "/images/projects/faro-inmobiliario/faro-09.webp",
        alt: "Red compartida entre agencias para proponer operaciones de co-broker",
      },
      {
        src: "/images/projects/faro-inmobiliario/faro-10.webp",
        alt: "Calculadora de presupuesto notarial con selector de estrategia de comisión",
      },
      {
        src: "/images/projects/faro-inmobiliario/faro-11.webp",
        alt: "Desglose de honorarios, aportes notariales, IVA y gastos registrales",
      },
      {
        src: "/images/projects/faro-inmobiliario/faro-12.webp",
        alt: "Modo agente en la calculadora de presupuesto notarial sin comisión",
      },
      {
        src: "/images/projects/faro-inmobiliario/faro-13.webp",
        alt: "Pantalla de inicio de sesión para agencias inmobiliarias",
      },
    ],
  },
  {
    slug: "qualify",
    title: "Qualify — Diseño UX/UI y QA",
    description:
      "Participación en diseño UX/UI y aseguramiento de calidad (QA) para plataforma de marketing y atención omnicanal.",
    content:
      "Trabajo enfocado en experiencia de usuario (UX), diseño de interfaz (UI) y control de calidad (QA) dentro de Qualify. Se evaluaron y refinaron flujos completos tanto en la landing informativa (portada principal, pasos de uso y funcionalidades) como en la aplicación web: inicio con checklist de onboarding, configuración de identidad de marca, conexión de redes y permisos, publicación directa, aprobación y calendario semanal, bandejas de atención para WhatsApp e Instagram Direct, y panel de métricas.",
    image: "/images/projects/qualify/qualify-hero.webp",
    imageAlt:
      "Portada principal de Qualify — Todo tu marketing al alcance de tus manos",
    technologies: ["UX/UI", "QA"],
    role: "QA & Diseñador UX/UI",
    year: "2026",
    featured: true,
    highlights: [
      "Revisión y pruebas de calidad (QA) en flujos completos de la landing y la aplicación web",
      "Diseño UX/UI para la landing de producto: portada, flujo en 3 pasos y tarjetas de funciones",
      "Onboarding inicial, configuración de identidad de marca y gestión de permisos en redes sociales",
      "Flujos de publicación directa, cola de aprobación y calendario semanal de programación",
      "Validación de interfaz y reglas de ventana de 24 h en bandejas de WhatsApp e Instagram Direct",
      "Panel de resultados semanales con métricas de redes, WhatsApp y página web",
    ],
    gallery: [
      {
        src: "/images/projects/qualify/qualify-hero.webp",
        alt: "Portada principal de la landing de Qualify con vista previa de flujo omnicanal",
      },
      {
        src: "/images/projects/qualify/qualify-11.webp",
        alt: "Sección Cómo funciona de la landing con flujo ilustrado en 3 pasos",
      },
      {
        src: "/images/projects/qualify/qualify-12.webp",
        alt: "Sección de funcionalidades de Qualify con tarjetas de marca, creación y calendario",
      },
      {
        src: "/images/projects/qualify/qualify-09.webp",
        alt: "Vista de Inicio en la aplicación con checklist de primera publicación y resumen semanal",
      },
      {
        src: "/images/projects/qualify/qualify-02.webp",
        alt: "Módulo Tu marca para configurar nombre, logo, tipografía, colores, voz y tono",
      },
      {
        src: "/images/projects/qualify/qualify-01.webp",
        alt: "Módulo Tus redes con diagnóstico de permisos de Instagram, Facebook y cuenta publicitaria",
      },
      {
        src: "/images/projects/qualify/qualify-04.webp",
        alt: "Flujo Publicar ahora (Paso 1 de 3) para seleccionar medios e ideas de publicación",
      },
      {
        src: "/images/projects/qualify/qualify-06.webp",
        alt: "Vista Por aprobar para revisar el estado de las publicaciones antes de programar",
      },
      {
        src: "/images/projects/qualify/qualify-05.webp",
        alt: "Calendario semanal Tu semana para planificar y programar publicaciones",
      },
      {
        src: "/images/projects/qualify/qualify-08.webp",
        alt: "Bandeja Por responder con resumen de mensajes pendientes en Instagram y WhatsApp",
      },
      {
        src: "/images/projects/qualify/qualify-07.webp",
        alt: "Bandeja de WhatsApp con control manual, estados y envío de mensajes aprobados",
      },
      {
        src: "/images/projects/qualify/qualify-10.webp",
        alt: "Detalle de chat en Instagram Direct con respuestas rápidas, plantillas y sugerencia con IA",
      },
      {
        src: "/images/projects/qualify/qualify-03.webp",
        alt: "Panel de Resultados con métricas semanales de redes, WhatsApp y página web",
      },
    ],
  },
  {
    slug: "chatbot-ecommerce",
    title: "Chatbot para Comercio Electrónico",
    description:
      "Asistente virtual con IA para búsqueda de catálogo, recomendación de productos y atención en tienda online.",
    content:
      "Asistente conversacional orientado a la atención de clientes en comercio electrónico. El backend está construido con Python e integra modelos de lenguaje locales mediante Ollama y Docker, mientras que la interfaz web desarrollada con HTML, JavaScript y CSS permite consultar productos por categoría, visualizar precios y especificaciones, y recibir recomendaciones personalizadas en tiempo real.",
    image: "/images/projects/chatbot-ecommerce/chatbot-01.webp",
    imageAlt:
      "Interfaz del asistente virtual de comercio electrónico mostrando búsqueda de productos",
    technologies: ["Python", "Docker", "Ollama", "JavaScript"],
    role: "Desarrollador Full Stack",
    featured: true,
    highlights: [
      "Asistente virtual para consultas sobre productos, especificaciones, envíos y horarios",
      "Búsqueda conversacional en catálogo con listado de precios y características técnicas",
      "Backend en Python con modelos de lenguaje locales ejecutados mediante Ollama",
      "Entorno contenerizado con Docker y frontend interactivo en HTML, JavaScript y CSS",
    ],
    gallery: [
      {
        src: "/images/projects/chatbot-ecommerce/chatbot-01.webp",
        alt: "Inicio de conversación con el asistente virtual y consulta de productos electrónicos",
      },
      {
        src: "/images/projects/chatbot-ecommerce/chatbot-02.webp",
        alt: "Listado de catálogo devuelto por el chatbot con precios y especificaciones",
      },
      {
        src: "/images/projects/chatbot-ecommerce/chatbot-03.webp",
        alt: "Recomendación personalizada y análisis de un producto específico por el asistente",
      },
    ],
  },
  {
    slug: "gestion-pagos",
    title: "Gestión de Pagos para Institución Educativa",
    description:
      "Sistema web para el registro de trámites académicos y control de pagos por transferencia en institución educativa.",
    content:
      "Aplicación web desarrollada para el C.E.N. Monseñor Antonio Ignacio Camargo Álvarez enfocada en el registro de trámites académicos y la validación de pagos por transferencia. Incluye formularios con validación en tiempo real para datos del funcionario y del titular, carga de recaudos en imagen (cédula, partida de nacimiento y comprobante bancario), selección dinámica de documentos académicos e integración con Firebase y Google Apps Script para automatizar la gestión interna.",
    image: "/images/projects/gestion-pagos/gestion-pagos-01.webp",
    imageAlt:
      "Formulario de registro de trámites académicos y pagos del C.E.N. Monseñor Antonio Ignacio Camargo Álvarez",
    technologies: ["JavaScript", "Firebase", "Google Apps Script"],
    role: "Desarrollador Full Stack",
    featured: true,
    highlights: [
      "Registro de trámites académicos con validación de campos obligatorios en tiempo real",
      "Carga de recaudos y comprobantes en imagen (JPG, PNG, GIF) con límite de tamaño",
      "Selección interactiva de documentos académicos, especialidad, año y recaudos a consignar",
      "Módulo de información de pago por transferencia (banco origen/destino, referencia y monto)",
      "Integración con Firebase y Google Apps Script para automatización y respaldo de datos",
    ],
    gallery: [
      {
        src: "/images/projects/gestion-pagos/gestion-pagos-01.webp",
        alt: "Cabecera del registro de trámites académicos con datos del funcionario y del titular",
      },
      {
        src: "/images/projects/gestion-pagos/gestion-pagos-02.webp",
        alt: "Carga de comprobantes de identidad y selección interactiva de tipo de documento",
      },
      {
        src: "/images/projects/gestion-pagos/gestion-pagos-03.webp",
        alt: "Selección de especialidad, condición del titular, año y recaudos a consignar",
      },
      {
        src: "/images/projects/gestion-pagos/gestion-pagos-04.webp",
        alt: "Formulario de información de pago con datos de transferencia bancaria y comprobante",
      },
    ],
  },
  {
    slug: "wordpress-web",
    title: "Desarrollo de Páginas Web con WordPress",
    description:
      "Creación y configuración de sitios web con WordPress, desde la estructura hasta el contenido.",
    content:
      "Desarrollo y configuración de páginas web con WordPress. El trabajo incluye la creación de la estructura del sitio, la personalización del tema, la configuración de menús y contenidos, y los ajustes de diseño responsive para distintos dispositivos.",
    image: "/images/projects/wordpress-tienda.webp",
    imageAlt: "Página web desarrollada con WordPress",
    technologies: ["WordPress", "HTML", "CSS"],
    role: "Desarrollador Web",
    year: "2026",
    featured: true,
    highlights: [
      "Creación y configuración de páginas web con WordPress",
      "Personalización de temas, menús y contenidos",
      "Diseño responsive adaptado a distintos dispositivos",
      "Configuración de entornos y publicación del sitio",
    ],
    gallery: [
      {
        src: "/images/projects/wordpress/optimized/wordpress-01.webp",
        alt: "Página principal de la web desarrollada con WordPress",
      },
      {
        src: "/images/projects/wordpress/optimized/wordpress-02.webp",
        alt: "Vista del catálogo de productos en la web",
      },
      {
        src: "/images/projects/wordpress/optimized/wordpress-03.webp",
        alt: "Detalle de un producto con su descripción y precio",
      },
      {
        src: "/images/projects/wordpress/optimized/wordpress-04.webp",
        alt: "Página de producto con opciones de compra",
      },
      {
        src: "/images/projects/wordpress/optimized/wordpress-05.webp",
        alt: "Carrito de compras con el resumen del pedido",
      },
      {
        src: "/images/projects/wordpress/optimized/wordpress-06.webp",
        alt: "Formulario de checkout con los datos del cliente",
      },
      {
        src: "/images/projects/wordpress/optimized/wordpress-07.webp",
        alt: "Selección de la pasarela de pago",
      },
      {
        src: "/images/projects/wordpress/optimized/wordpress-08.webp",
        alt: "Confirmación del pago realizado",
      },
      {
        src: "/images/projects/wordpress/optimized/wordpress-09.webp",
        alt: "Página de thank you tras completar la compra",
      },
      {
        src: "/images/projects/wordpress/optimized/wordpress-10.webp",
        alt: "Panel de administración de WordPress",
      },
      {
        src: "/images/projects/wordpress/optimized/wordpress-11.webp",
        alt: "Gestión de pedidos desde el panel de administración",
      },
      {
        src: "/images/projects/wordpress/optimized/wordpress-12.webp",
        alt: "Listado de clientes registrados en la web",
      },
      {
        src: "/images/projects/wordpress/optimized/wordpress-13.webp",
        alt: "Configuración de métodos de envío",
      },
    ],
  },
  {
    slug: "ia-automatizacion",
    title: "Integración de Herramientas y Agentes de IA",
    description:
      "Conexión de modelos de IA con herramientas y servicios mediante MCP, n8n y Ollama.",
    content:
      "Experiencia conectando modelos de IA con herramientas y servicios a través de MCP. Se exploraron flujos de trabajo y agentes con n8n, y se utilizaron Claude, OpenCode y Ollama como herramientas de apoyo al desarrollo de software.",
    image: "/images/projects/ia-automatizacion.webp",
    imageAlt: "Portada de integración de herramientas y agentes de IA",
    technologies: ["MCP", "n8n", "Claude", "Ollama"],
    role: "Integración de IA",
    featured: true,
    highlights: [
      "Conexión de modelos de IA con herramientas y servicios mediante MCP",
      "Conocimientos básicos de flujos y agentes con n8n",
      "Uso de Claude y OpenCode como apoyo al desarrollo",
      "Modelos locales con Ollama para pruebas e integración",
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const allTechnologies = Array.from(
  new Set(projects.flatMap((project) => project.technologies))
).sort();

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
