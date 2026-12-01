import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Check, Gift } from "lucide-react";
import { COMBOS, PRODUCTS, inr } from "@/data/catalog";
import { useCart } from "@/lib/cart";
import { ComboCard } from "@/components/ComboCard";
import { ProductImage } from "@/components/ProductImage";
import { PageHeader } from "@/components/Layout";
import { SectionTitle } from "@/components/ProductCard";

export const Route = createFileRoute("/combos")({
  head: () => ({ meta: [{ title: "Gift Boxes & Combos — Neeraj Essential Oil" }, { name: "description", content: "Curated essential-oil gift boxes and a Build Your Own Box of any three oils, with gift messages." }, { property: "og:title", content: "Gift Boxes & Combos — Neeraj Essential Oil" }, { property: "og:description", content: "Curated oil sets and build-your-own gift boxes." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "/combos" }] }),
  component: Combos,
});

function Combos() {
  const { add } = useCart();
  const eligible = PRODUCTS.filter((p) => p.comboEligible);
  const [sel, setSel] = useState<string[]>([]);
  const chosen = sel.map((s) => eligible.find((p) => p.slug === s)!);
  const total = chosen.reduce((t, p) => t + (p.sizes[0].price ?? 0), 0);
  const toggle = (s: string) => setSel((x) => (x.includes(s) ? x.filter((y) => y !== s) : x.length < 3 ? [...x, s] : x));
  return (
    <>
      <PageHeader title="Gift Boxes & Combos" sub="Thoughtful sets from the Nilgiris. Add a gift message at checkout." />
      <div className="container-x py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{COMBOS.map((c) => <ComboCard key={c.slug} c={c} />)}</div>
        <section id="build" className="mt-12">
          <SectionTitle title="Build Your Own Box" sub="Pick any three oils (smallest size of each). Bundle offers are confirmed on WhatsApp." />
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-8">
            {eligible.map((p) => {
              const on = sel.includes(p.slug);
              return (
                <button key={p.slug} onClick={() => toggle(p.slug)} className={`relative overflow-hidden rounded-xl border bg-card text-left transition ${on ? "ring-2 ring-forest" : ""} ${!on && sel.length >= 3 ? "opacity-50" : ""}`}>
                  <ProductImage p={p} />
                  {on && <span className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-forest text-cream"><Check className="h-4 w-4" /></span>}
                  <span className="block truncate px-2 py-1.5 text-xs font-medium">{p.name}</span>
                </button>
              );
            })}
          </div>
          <div className="sticky bottom-16 mt-4 flex flex-col gap-3 rounded-2xl border bg-card p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between lg:bottom-4">
            <p className="text-sm"><Gift className="mr-1 inline h-4 w-4 text-gold" />{sel.length}/3 selected{chosen.length > 0 && ` · ${chosen.map((p) => p.name).join(", ")}`}{sel.length === 3 && <b className="ml-1">· {inr(total)}</b>}</p>
            <button disabled={sel.length !== 3} className="btn btn-primary shrink-0" onClick={() => {
              add({ key: `box|${[...sel].sort().join("+")}`, slug: "build-your-own-box", name: "Build Your Own Box", variant: "Gift box", unitPrice: total, image: chosen[0].backdrop, kind: "combo", contents: chosen.map((p) => `${p.name} ${p.sizes[0].label}`) });
              toast.success("Your gift box was added to cart"); setSel([]);
            }}>Add Box to Cart</button>
          </div>
        </section>
      </div>
    </>
  );
}
