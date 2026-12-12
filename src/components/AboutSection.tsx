import { motion, useReducedMotion } from 'motion/react';
import { Zap } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0A0910]/45 py-20 backdrop-blur-[2px] lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clean Text-Only Profile Summary Card (Zero images) */}
          <motion.div
            className="lg:col-span-5"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="rounded-2xl border border-amber-400/20 bg-[#100F15]/90 p-6 backdrop-blur-md sm:p-7">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div>
                  <p className="font-display text-lg font-bold text-zinc-100">
                    {PROFILE.name}
                  </p>
                  <p className="mt-0.5 text-xs text-amber-400">
                    {PROFILE.subtitle}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                  <Zap className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <dl className="mt-5 divide-y divide-zinc-800/80 text-sm">
                <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
                  <dt className="text-zinc-400">Degree</dt>
                  <dd className="font-medium text-zinc-100 text-right">
                    B.S. Computer Science
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-zinc-400">Primary Focus</dt>
                  <dd className="font-medium text-zinc-100 text-right">
                    Full-Stack Web Development
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-zinc-400">Location</dt>
                  <dd className="font-medium text-zinc-100 text-right">
                    {PROFILE.location}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3 last:pb-0">
                  <dt className="text-zinc-400">Email</dt>
                  <dd className="truncate font-mono text-xs text-amber-300 text-right">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>

          {/* Right Column: Personal Journey */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm font-semibold tracking-wide text-amber-400">
              About Me · The Journey
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {PROFILE.aboutHeading}
            </h2>

            <p className="mt-4 text-lg font-medium leading-relaxed text-zinc-200">
              {PROFILE.aboutLead}
            </p>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-zinc-400">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-zinc-800/90 pt-7 sm:grid-cols-3">
              {PROFILE.aboutHighlights.map((item) => (
                <div key={item.label}>
                  <p className="text-xs font-medium text-zinc-400">{item.label}</p>
                  <p className="font-display mt-1 text-base font-semibold text-zinc-100">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
