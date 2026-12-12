import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Github, Zap } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory
} from '../data/projects';

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Projects');

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative bg-[#0A0910]/45 py-20 backdrop-blur-[2px] lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            className="max-w-xl"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm font-semibold tracking-wide text-amber-400">
              My Missions
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Completed Missions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              Selected web applications, backend systems, and academic coursework—clean, functional, and built from scratch.
            </p>
          </motion.div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#100F15] p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400 ${
                    active
                      ? 'bg-amber-400 text-zinc-950 shadow-sm'
                      : 'text-zinc-300 hover:bg-zinc-800/70 hover:text-amber-300'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Text-First Project Cards (Zero images) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#100F15]/95 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-[0_10px_32px_rgba(250,204,21,0.09)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/80 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />

              <div className="flex items-center justify-between gap-2 text-xs font-medium tabular-nums">
                <div className="flex items-center gap-2 text-amber-400">
                  <span>{project.category}</span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span className="text-zinc-400">{project.year}</span>
                </div>
                <Zap
                  className="h-4 w-4 text-zinc-700 transition-colors group-hover:text-amber-400"
                  aria-hidden="true"
                />
              </div>

              <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-zinc-100 transition-colors group-hover:text-amber-300">
                {project.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>

              <p className="font-mono mt-5 text-xs text-zinc-300">
                {project.technologies.join(' · ')}
              </p>

              <div className="mt-5 flex items-center gap-5 border-t border-zinc-800/80 pt-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:text-amber-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub Repo</span>
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 transition-colors hover:text-amber-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
