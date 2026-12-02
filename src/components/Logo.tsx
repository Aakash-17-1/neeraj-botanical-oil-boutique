import emblem from "@/assets/neeraj-emblem.png.asset.json";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <img src={emblem.url} alt="Neeraj Essential Oil official emblem" width={48} height={48} className="h-9 w-9 shrink-0 rounded-sm border border-gold/50 bg-cream object-contain p-0.5 shadow-soft sm:h-12 sm:w-12" />
      <span className="flex min-w-0 flex-col leading-none">
        <span className={`font-display text-xl font-semibold sm:text-2xl ${light ? "text-cream" : "text-forest"}`}>Neeraj</span>
        <span className={`truncate font-display text-[11px] tracking-[0.2em] sm:text-xs ${light ? "text-gold-soft" : "text-forest/80"}`}>ESSENTIAL OIL</span>
      </span>
    </span>
  );
}
