import { Link } from "@tanstack/react-router";
import { ShoppingBag, MessageCircle, Info } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { bottleImageForSize, inr, waLink, type Product } from "@/data/catalog";
import { useCart } from "@/lib/cart";
import { ProductImage } from "./ProductImage";

export function UsesHintBanner() {
  return (
    <p className="mb-4 flex items-center justify-center gap-2 rounded-xl border border-forest/15 bg-secondary/70 px-3 py-2 text-center text-xs font-medium text-forest sm:text-sm">
      <Info className="h-4 w-4 shrink-0 text-gold" />
      <span>Tap any oil to see what it is used for and how to use it.</span>
    </p>
  );
}

export function ProductCard({ p, pulseHint = false }: { p: Product; pulseHint?: boolean }) {
  const { add } = useCart();
  const [si, setSi] = useState<number | null>(p.sizes.length === 1 ? 0 : null);
  const size = si != null ? p.sizes[si] : undefined;
  const allUnpriced = p.sizes.every((s) => s.price == null);
  const waPrompt = size
    ? `Hello, what is the price of ${p.name} (${size.label})?`
    : `Hello, what is the price of ${p.name}?`;

  return (
    <div className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition hover:-translate-y-0.5">
      <Link to="/product/$slug" params={{ slug: p.slug }} className="relative block overflow-hidden">
        <ProductImage p={p} sizeMl={size?.ml} className="product-image-zoom" />
        {p.badge && (
          <span className="absolute left-2 top-2 z-[2] rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-forest-deep shadow-sm">
            {p.badge}
          </span>
        )}
        <span
          className={`pointer-events-none absolute inset-x-1 bottom-1.5 z-[2] mx-auto flex w-fit max-w-[calc(100%-0.5rem)] items-center justify-center gap-1 rounded-full bg-forest/80 px-2 py-1 text-[9.5px] font-medium leading-tight text-cream backdrop-blur-[2px] sm:inset-x-1.5 sm:px-2.5 sm:text-[11px] ${pulseHint ? "uses-pill-pulse" : ""}`}
        >
          <Info className="h-3 w-3 shrink-0 text-gold-soft" />
          <span className="uses-pill-default truncate">Tap for uses &amp; how to use</span>
          <span className="uses-pill-hover hidden">View uses</span>
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <Link to="/product/$slug" params={{ slug: p.slug }} className="min-w-0">
          <h3 className="text-base leading-tight sm:text-lg">{p.name}</h3>
          {p.subtitle && <p className="truncate text-xs text-muted-foreground">({p.subtitle})</p>}
        </Link>
        <Link to="/product/$slug" params={{ slug: p.slug }} className="inline-flex w-fit items-center gap-0.5 text-xs font-semibold text-gold hover:underline">
          See uses and how to use &gt;
        </Link>
        {p.note && <p className="text-xs text-muted-foreground">{p.note}</p>}
        {p.mood && <p className="text-[11px] font-medium uppercase tracking-wider text-gold">{p.mood}</p>}
        {p.sizes.length > 1 && (
          <div className="flex flex-wrap gap-1">
            {p.sizes.map((s, i) => (
              <button key={s.label} onClick={() => setSi(i)} data-active={i === si} className="chip !px-2 !py-0.5 !text-[11px]">
                {s.compareAt ? `Pack of ${Math.round(s.ml / (p.sizes[0].ml || 1))}` : `${s.ml}ml`}
              </button>
            ))}
          </div>
        )}
        <div className="mt-auto pt-1">
          {allUnpriced || (size && size.price == null) ? (
            <p className="text-sm text-muted-foreground">Ask on WhatsApp{size ? ` · ${size.label}` : ""}</p>
          ) : size && size.price != null ? (
            <p className="font-semibold text-forest">
              {inr(size.price)} {size.compareAt && <s className="text-xs font-normal text-muted-foreground">{inr(size.compareAt)}</s>}{" "}
              {p.sizes.length > 1 && <span className="text-xs font-normal text-muted-foreground">· {size.label}</span>}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">Select a size to see price</p>
          )}
          {size?.compareAt && size.price != null && <p className="text-xs font-semibold text-gold">Save {inr(size.compareAt - size.price)}</p>}
        </div>
        {allUnpriced || (size && size.price == null) ? (
          <a className="btn btn-wa w-full !py-2 !text-sm" href={waLink(waPrompt)} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
          </a>
        ) : size && size.price != null ? (
          <button
            className="btn btn-primary w-full !py-2 !text-sm"
            onClick={() => {
              add({ key: `${p.slug}|${size.label}`, slug: p.slug, name: p.name, variant: size.label, unitPrice: size.price, image: bottleImageForSize(p, size.ml) ?? p.backdrop, kind: "product" });
              toast.success(`${p.name} ${size.label} added to cart`);
            }}
          >
            <ShoppingBag className="h-4 w-4" /> Add to Cart
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-outline w-full !py-2 !text-sm"
            onClick={() => toast.info(`Please select a size for ${p.name}`)}
          >
            Select a size
          </button>
        )}
      </div>
    </div>
  );
}

export function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-6 text-center sm:mb-8">
      <h2 className="gold-rule text-2xl sm:text-3xl">{title}</h2>
      {sub && <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">{sub}</p>}
    </div>
  );
}
