import { bottleImageForSize, type Product } from "@/data/catalog";

/** Bottle-first image: owner photo centred over the ingredient backdrop; placeholder until supplied. */
export function ProductImage({ p, className = "", eager = false, sizeMl }: { p: Product; className?: string; eager?: boolean; sizeMl?: number }) {
  if (p.imagePresentation === "full-artwork" && p.image) {
    return (
      <div className={`relative aspect-square overflow-hidden bg-secondary ${className}`}>
        <img src={p.image} alt={`${p.name} original product artwork`} loading={eager ? "eager" : "lazy"} width={816} height={816} className="absolute inset-0 h-full w-full object-contain" />
      </div>
    );
  }
  const bottleImage = bottleImageForSize(p, sizeMl);
  return (
    <div className={`relative aspect-square overflow-hidden bg-secondary ${className}`}>
      <img src={p.backdrop} alt={`${p.name} ingredients with golden oil droplets`} loading={eager ? "eager" : "lazy"} width={816} height={816} className="absolute inset-0 h-full w-full object-cover" />
      {bottleImage ? (
        <img src={bottleImage} alt={`${p.name}${sizeMl ? ` ${sizeMl} ml` : ""} bottle by Neeraj Essential Oil`} loading={eager ? "eager" : "lazy"} className="absolute inset-[9%] m-auto h-[82%] w-[82%] object-contain drop-shadow-xl" />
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
