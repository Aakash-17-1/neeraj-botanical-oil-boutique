import { Link } from "@tanstack/react-router";
import { ShoppingBag, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { bottleImageForSize, inr, minPrice, waLink, type Product } from "@/data/catalog";
import { useCart } from "@/lib/cart";
import { ProductImage } from "./ProductImage";

export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  const [si, setSi] = useState(0);
  const size = p.sizes[si];
  const from = minPrice(p);
  return (
    <div className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition hover:-translate-y-0.5">
      <Link to="/product/$slug" params={{ slug: p.slug }} className="block">
        <ProductImage p={p} sizeMl={size.ml} className="transition duration-500 group-hover:scale-[1.02]" />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <Link to="/product/$slug" params={{ slug: p.slug }} className="min-w-0">
          <h3 className="text-base leading-tight sm:text-lg">{p.name}</h3>
          {p.subtitle && <p className="truncate text-xs text-muted-foreground">({p.subtitle})</p>}
        </Link>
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
          {size.price != null ? (
            <p className="font-semibold text-forest">
              {inr(size.price)} {size.compareAt && <s className="text-xs font-normal text-muted-foreground">{inr(size.compareAt)}</s>} <span className="text-xs font-normal text-muted-foreground">{p.sizes.length > 1 ? `· ${size.label} · from ${inr(from!)}` : ""}</span>
            </p>
          ) : null}
          {size.compareAt && size.price != null && <p className="text-xs font-semibold text-gold">Save {inr(size.compareAt - size.price)}</p>}
          {size.price == null && (
            <p className="text-sm text-muted-foreground">Price on WhatsApp</p>
          )}
        </div>
        {size.price != null ? (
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
          <a className="btn btn-wa w-full !py-2 !text-sm" href={waLink(`Hello, what is the price of ${p.name}?`)} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
          </a>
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
