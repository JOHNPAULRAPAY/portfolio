import { motion, useReducedMotion } from 'motion/react';
import { Code2, Database, Terminal, Wrench, Zap } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Database,
  programming: Terminal,
  tools: Wrench
};

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative bg-transparent py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-2xl"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-semibold tracking-wide text-amber-400">
            Thunder Techniques
          </p>
          <h2
            className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            My Technical Arsenal
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            Core languages, frameworks, and tools I rely on across frontend, backend, and software development.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <motion.div
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="group relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#100F15]/90 p-6 transition-all duration-200 hover:border-amber-400/60 hover:shadow-[0_0_28px_rgba(250,204,21,0.08)] sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div className="flex items-center justify-between border-b border-zinc-800/90 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-400/25 bg-amber-400/10 text-amber-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-zinc-100">
                        {category.title}
                      </h3>
                      <p className="text-xs text-zinc-400">{category.subtitle}</p>
                    </div>
                  </div>
                  <Zap
                    className="h-4 w-4 text-zinc-700 transition-colors group-hover:text-amber-400"
                    aria-hidden="true"
                  />
                </div>

                <ul className="mt-5 divide-y divide-zinc-800/70">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                    >
                      <span className="text-sm font-semibold text-zinc-100">
                        {skill.name}
                      </span>
                      <span className="text-right text-xs text-zinc-400">
                        {skill.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
