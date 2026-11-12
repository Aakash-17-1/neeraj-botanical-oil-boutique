export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <svg viewBox="0 0 48 40" className="h-8 w-10 shrink-0 sm:h-10 sm:w-12" aria-hidden>
        <path d="M24 38C10 34 4 22 6 6c12 2 20 12 18 32Z" className={light ? "fill-sage" : "fill-sage"} />
        <path d="M24 38c14-4 20-16 18-32-12 2-20 12-18 32Z" className={light ? "fill-cream" : "fill-forest"} />
      </svg>
      <span className="flex min-w-0 flex-col leading-none">
        <span className={`font-display text-xl font-semibold sm:text-2xl ${light ? "text-cream" : "text-forest"}`}>Neeraj</span>
        <span className={`truncate font-display text-[11px] tracking-[0.2em] sm:text-xs ${light ? "text-gold-soft" : "text-forest/80"}`}>ESSENTIAL OILS</span>
      </span>
    </span>
  );
}
