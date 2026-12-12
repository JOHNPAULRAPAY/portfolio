import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Download, Zap } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { LightningBackdrop } from './LightningBackdrop';
import { downloadPortfolioResume } from '../utils/downloadResume';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-transparent pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <LightningBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Introduction & Actions */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-amber-400">
              <Zap className="h-4 w-4" aria-hidden="true" />
              <span>{PROFILE.subtitle}</span>
            </p>

            <h1
              className="font-display mt-5 max-w-2xl font-bold tracking-tight text-zinc-50"
              style={{
                fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)',
                lineHeight: 1.1,
                textWrap: 'balance'
              }}
            >
              Hello, I&apos;m{' '}
              <span className="text-amber-400">{PROFILE.name}</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {PROFILE.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-400 px-6 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(250,204,21,0.22)] transition-all duration-150 hover:bg-amber-300 hover:shadow-[0_0_32px_rgba(250,204,21,0.38)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#about"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-zinc-700/90 bg-[#100F14]/80 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors duration-150 hover:border-amber-400/70 hover:text-amber-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                About Me
              </a>

              <button
                type="button"
                onClick={downloadPortfolioResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-amber-400/30 bg-transparent px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:border-amber-400/70 hover:text-amber-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <Download className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Zenitsu Thunder Sigil Vector Centerpiece (Zero <img> tags) */}
          <motion.div
            className="lg:col-span-5"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-amber-400/25 bg-[#0F0E13]/90 p-7 backdrop-blur-md shadow-[0_0_50px_rgba(245,158,11,0.08)] sm:p-8">
              {/* Subtle Uroko background inside crest card */}
              <div className="bg-uroko-pattern pointer-events-none absolute inset-0 opacity-60" />

              {/* Central Thunder Crest SVG */}
              <div className="relative mx-auto flex aspect-square max-w-[280px] items-center justify-center">
                <div
                  aria-hidden="true"
                  className="animate-aura-breathe absolute inset-8 rounded-full bg-amber-400/15 blur-2xl"
                />

                <svg
                  viewBox="0 0 320 320"
                  className="relative z-10 h-full w-full"
                  fill="none"
                  role="img"
                  aria-label="Zenitsu Thunder Breathing geometric emblem"
                >
                  {/* Outer rotating ring */}
                  <g className="animate-sigil-slow">
                    <circle
                      cx="160"
                      cy="160"
                      r="142"
                      stroke="#FACC15"
                      strokeOpacity="0.28"
                      strokeWidth="1"
                      strokeDasharray="6 8"
                    />
                    <polygon
                      points="160,18 283,89 283,231 160,302 37,231 37,89"
                      stroke="#F59E0B"
                      strokeOpacity="0.32"
                      strokeWidth="1"
                    />
                  </g>

                  {/* Counter-rotating inner Uroko triangle geometry */}
                  <g className="animate-sigil-reverse">
                    <polygon
                      points="160,42 262,219 58,219"
                      stroke="#FACC15"
                      strokeOpacity="0.45"
                      strokeWidth="1.25"
                    />
                    <polygon
                      points="160,278 262,101 58,101"
                      stroke="#F59E0B"
                      strokeOpacity="0.35"
                      strokeWidth="1"
                    />
                    <circle
                      cx="160"
                      cy="160"
                      r="90"
                      stroke="#FDE047"
                      strokeOpacity="0.25"
                      strokeWidth="1"
                    />
                  </g>

                  {/* Static Nichirin Tsuba inner ring & golden lightning bolt */}
                  <circle
                    cx="160"
                    cy="160"
                    r="56"
                    fill="#111015"
                    stroke="#FACC15"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M170 116 L138 164 L161 164 L149 204 L184 154 L160 154 Z"
                    fill="#FACC15"
                    stroke="#FEF08A"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Clean typographic summary below crest */}
              <div className="relative z-10 mt-5 border-t border-zinc-800/90 pt-4 text-center">
                <p className="font-display text-sm font-semibold tracking-wide text-zinc-100">
                  {PROFILE.name}
                </p>
                <p className="mt-1 text-xs text-amber-300/90">
                  HTML · React · Vue.js · PHP · Python · MySQL
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width summary bar below hero split */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-zinc-800/80 pt-8 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium text-zinc-400">Frontend Craft</p>
            <p className="font-display mt-1 text-base font-semibold text-zinc-100">
              HTML · CSS · JavaScript · React · Vue.js
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-400">Backend &amp; Data</p>
            <p className="font-display mt-1 text-base font-semibold text-zinc-100">
              PHP · Python · MySQL
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-400">Programming &amp; Tools</p>
            <p className="font-display mt-1 text-base font-semibold text-zinc-100">
              Java · C# · Git · Vercel · Netlify
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
