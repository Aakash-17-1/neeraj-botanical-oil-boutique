import type { Product } from "@/data/catalog";

/** Bottle-first image: owner photo centred over the ingredient backdrop; placeholder until supplied. */
export function ProductImage({ p, className = "", eager = false }: { p: Product; className?: string; eager?: boolean }) {
  return (
    <div className={`relative aspect-square overflow-hidden bg-secondary ${className}`}>
      <img src={p.backdrop} alt={`${p.name} ingredients with golden oil droplets`} loading={eager ? "eager" : "lazy"} width={816} height={816} className="absolute inset-0 h-full w-full object-cover" />
      {p.image ? (
        <img src={p.image} alt={`${p.name} oil bottle by Neeraj Essential Oils`} loading={eager ? "eager" : "lazy"} className="absolute inset-x-[22%] bottom-[8%] top-[8%] m-auto h-[84%] w-auto object-contain drop-shadow-xl" />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <div className="flex h-[52%] w-[26%] flex-col items-center justify-end rounded-t-[40%] rounded-b-lg border-2 border-dashed border-gold/70 bg-card/40 pb-2 backdrop-blur-[1px]">
            <span className="px-1 text-center text-[9px] font-medium uppercase leading-tight tracking-wider text-forest/70 sm:text-[10px]">Bottle photo soon</span>
          </div>
        </div>
      )}
    </div>
  );
}
