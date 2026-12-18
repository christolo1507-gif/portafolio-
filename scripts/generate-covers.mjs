/**
 * Genera las portadas de los proyectos que no tenían imagen.
 * Produce un WebP con degradado y el nombre del proyecto.
 *
 * Uso: node scripts/generate-covers.mjs
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.resolve("public/images/projects");

const covers = [
  {
    file: "chatbot-ecommerce.webp",
    label: "Chatbot",
    sub: "Python · Ollama · Docker",
    from: "#4f46e5",
    to: "#0ea5e9",
  },
  {
    file: "gestion-pagos.webp",
    label: "Gestión de Pagos",
    sub: "Firebase · Apps Script",
    from: "#0ea5e9",
    to: "#4f46e5",
  },
  {
    file: "ia-automatizacion.webp",
    label: "Agentes de IA",
    sub: "MCP · n8n · Ollama",
    from: "#7c3aed",
    to: "#2563eb",
  },
];

function svg({ label, sub, from, to }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${from}"/>
        <stop offset="100%" stop-color="${to}"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <circle cx="1000" cy="120" r="220" fill="#ffffff" opacity="0.08"/>
    <circle cx="180" cy="560" r="260" fill="#ffffff" opacity="0.06"/>
    <g fill="#ffffff" font-family="Segoe UI, Helvetica, Arial, sans-serif" text-anchor="middle">
      <text x="600" y="300" font-size="76" font-weight="700">${label}</text>
      <text x="600" y="368" font-size="34" opacity="0.85">${sub}</text>
    </g>
  </svg>`;
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  for (const cover of covers) {
    const dest = path.join(OUT_DIR, cover.file);
    await sharp(Buffer.from(svg(cover)))
      .webp({ quality: 88 })
      .toFile(dest);
    console.log("generado:", cover.file);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
