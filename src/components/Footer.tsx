import { PROFILE } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-amber-400/15 bg-[#060509]/85 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-zinc-100">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            &copy; {year} {PROFILE.name}. All rights reserved.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-400"
        >
          <a href="#home" className="transition-colors hover:text-amber-300">
            Home
          </a>
          <a href="#about" className="transition-colors hover:text-amber-300">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-amber-300">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-amber-300">
            Projects
          </a>
          <a href="#education" className="transition-colors hover:text-amber-300">
            Education
          </a>
          <a href="#contact" className="transition-colors hover:text-amber-300">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
