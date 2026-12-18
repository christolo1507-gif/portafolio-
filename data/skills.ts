import { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend y diseño",
    skills: [
      { name: "UX/UI", level: "intermedio", value: 65 },
      { name: "JavaScript", level: "intermedio", value: 70 },
      { name: "HTML5", level: "intermedio", value: 75 },
      { name: "CSS3", level: "intermedio", value: 72 },
      { name: "Tailwind CSS", level: "intermedio", value: 70 },
      { name: "React", level: "intermedio", value: 65 },
      { name: "Next.js", level: "intermedio", value: 60 },
    ],
  },
  {
    title: "Desarrollo y backend",
    skills: [
      { name: "TypeScript", level: "intermedio", value: 60 },
      { name: "Python", level: "intermedio", value: 65 },
      { name: "Integración de APIs", level: "intermedio", value: 65 },
      { name: "Estructura frontend/backend", level: "intermedio", value: 65 },
      { name: "JSON", level: "intermedio", value: 75 },
    ],
  },
  {
    title: "CMS y desarrollo web",
    skills: [{ name: "WordPress", level: "intermedio", value: 70 }],
  },
  {
    title: "Datos e infraestructura",
    skills: [
      { name: "Firebase", level: "intermedio", value: 60 },
      { name: "Docker", level: "intermedio", value: 55 },
      { name: "Variables de entorno (.env)", level: "intermedio", value: 65 },
    ],
  },
  {
    title: "IA y automatización",
    skills: [
      { name: "Ollama", level: "intermedio", value: 60 },
      { name: "MCP", level: "intermedio", value: 55 },
      { name: "Claude", level: "intermedio", value: 65 },
      { name: "OpenCode", level: "intermedio", value: 60 },
      { name: "Agentes de IA", level: "intermedio", value: 55 },
      { name: "n8n", level: "iniciando", value: 40 },
    ],
  },
  {
    title: "Herramientas y servicios",
    skills: [
      { name: "QA / Testing", level: "intermedio", value: 65 },
      { name: "Git", level: "intermedio", value: 65 },
      { name: "GitHub", level: "intermedio", value: 65 },
      { name: "Google Apps Script", level: "intermedio", value: 55 },
      { name: "Google Chat", level: "iniciando", value: 40 },
    ],
  },
];
