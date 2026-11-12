import { Gift, ShoppingBag, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { comboOriginal, comboPrice, getProduct, inr, waLink, type Combo } from "@/data/catalog";
import { useCart } from "@/lib/cart";
import { ProductImage } from "./ProductImage";

export function ComboCard({ c }: { c: Combo }) {
  const { add } = useCart();
  const prods = c.items.map((s) => getProduct(s)!);
  const orig = comboOriginal(c.items);
  const price = comboPrice(c);
  return (
    <div className="flex w-[78vw] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border bg-card shadow-soft sm:w-auto sm:max-w-none">
      <div className="grid grid-cols-3 gap-0.5 bg-gold-soft p-0.5">
        {prods.map((p) => <ProductImage key={p.slug} p={p} />)}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2 text-gold"><Gift className="h-4 w-4 shrink-0" /><span className="text-xs font-semibold uppercase tracking-wider">{c.note}</span></div>
        <h3 className="text-lg">{c.name}</h3>
        <ul className="text-sm text-muted-foreground">
          {prods.map((p) => <li key={p.slug}>• {p.name} {p.sizes[0].label}</li>)}
        </ul>
        <div className="mt-auto">
          {price != null ? (
            <p><span className="text-lg font-semibold text-forest">{inr(price)}</span> <s className="text-sm text-muted-foreground">{inr(orig)}</s> <span className="text-sm font-semibold text-gold">Save {inr(orig - price)}</span></p>
          ) : (
            <p className="text-sm"><span className="font-semibold text-forest">{inr(orig)}</span> <span className="text-muted-foreground">items total · bundle offer on WhatsApp</span></p>
          )}
        </div>
        <button className="btn btn-primary w-full !text-sm" onClick={() => {
          add({ key: `combo|${c.slug}`, slug: c.slug, name: c.name, variant: "Gift box", unitPrice: price ?? orig, image: prods[0].backdrop, kind: "combo", contents: prods.map((p) => `${p.name} ${p.sizes[0].label}`) });
          toast.success(`${c.name} added to cart`);
        }}>
          <ShoppingBag className="h-4 w-4" /> Add Combo to Cart
        </button>
        <a className="text-center text-xs text-forest underline" href={waLink(`Hello, I'd like the ${c.name}. Please share the bundle price.`)} target="_blank" rel="noreferrer"><MessageCircle className="mr-1 inline h-3 w-3" />Ask about this gift box</a>
      </div>
    </div>
  );
}
