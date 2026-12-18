import { skillGroups } from "@/data/skills";
import { SkillLevel } from "@/types";

const levelStyles: Record<SkillLevel, { label: string; className: string }> = {
  avanzado: {
    label: "Avanzado",
    className: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  },
  intermedio: {
    label: "Intermedio",
    className: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  },
  iniciando: {
    label: "Iniciando",
    className: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
  },
};

export default function Skills() {
  return (
    <section id="habilidades" className="section scroll-mt-20 bg-[var(--color-bg-soft)]">
      <div className="container-page">
        <div className="text-center">
          <h2 className="section-title">Habilidades</h2>
          <p className="section-subtitle mx-auto">
            El stack con el que trabajo y mi nivel de dominio en cada tecnología.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="card p-6">
              <h3 className="font-semibold tracking-tight">{group.title}</h3>

              <ul className="mt-5 space-y-4">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[0.68rem] font-semibold ${levelStyles[skill.level].className}`}
                      >
                        {levelStyles[skill.level].label}
                      </span>
                    </div>

                    <div
                      className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--color-surface-2)]"
                      role="progressbar"
                      aria-valuenow={skill.value}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${skill.name}: ${skill.value}%`}
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[var(--color-brand)] to-[var(--color-accent)] transition-[width] duration-700"
                        style={{ width: `${skill.value}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
