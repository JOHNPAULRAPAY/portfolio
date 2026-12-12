import { motion, useReducedMotion } from 'motion/react';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import {
  CERTIFICATIONS,
  CURRENT_LEARNING,
  EDUCATION_TIMELINE
} from '../data/education';

export function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="relative overflow-hidden bg-transparent py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-2xl"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-semibold tracking-wide text-amber-400">
            My Training
          </p>
          <h2
            className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Education &amp; Discipline
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            Academic foundations, relevant certifications, and daily learning milestones.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 8 cols: Timeline */}
          <div className="relative lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3.5 w-px bg-gradient-to-b from-amber-400 via-amber-500/35 to-transparent"
            />

            <div className="space-y-8">
              {EDUCATION_TIMELINE.map((entry, idx) => (
                <motion.div
                  key={entry.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="relative pl-11"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-5 left-2 h-3.5 w-3.5 rotate-45 border border-amber-300 bg-[#070609] shadow-[0_0_10px_rgba(250,204,21,0.55)]"
                  />

                  <div className="rounded-2xl border border-zinc-800/90 bg-[#100F15]/90 p-6 transition-colors duration-200 hover:border-amber-400/50">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                      <span className="font-mono text-amber-400 tabular-nums">
                        {entry.period}
                      </span>
                      <span className="text-zinc-400">{entry.track}</span>
                    </div>

                    <h3 className="font-display mt-2 text-xl font-bold text-zinc-100">
                      {entry.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-zinc-300">
                      <GraduationCap className="h-4 w-4 text-amber-400" aria-hidden="true" />
                      <span>{entry.institution}</span>
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {entry.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4 text-sm text-zinc-300">
                      {entry.milestones.map((milestone) => (
                        <li key={milestone} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                          />
                          <span>{milestone}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right 4 cols: Certifications & Learning Progress */}
          <div className="space-y-6 lg:col-span-4">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-zinc-800/90 bg-[#100F15]/90 p-6"
            >
              <div className="flex items-center gap-2.5 border-b border-zinc-800 pb-3">
                <Award className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-zinc-100">
                  Certifications
                </h3>
              </div>

              <div className="mt-4 divide-y divide-zinc-800/80">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.id} className="py-3.5 first:pt-1 last:pb-0">
                    <p className="text-sm font-semibold text-zinc-100">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-xs text-zinc-400 tabular-nums">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-amber-400/25 bg-[#100F15]/90 p-6"
            >
              <div className="flex items-center gap-2.5 border-b border-zinc-800 pb-3">
                <BookOpen className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-zinc-100">
                  Learning Progress
                </h3>
              </div>

              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
                {CURRENT_LEARNING.map((goal) => (
                  <li key={goal} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-amber-400"
                    />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
