export function SectionDivider() {
  return (
    <div aria-hidden="true" className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="relative flex items-center justify-center">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-amber-400/25 to-transparent" />
        <span className="absolute h-2 w-2 rotate-45 border border-amber-400/50 bg-[#070609]" />
      </div>
    </div>
  );
}
