import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { PRODUCTS, waLink } from "@/data/catalog";
import { ProductCard, SectionTitle } from "@/components/ProductCard";
import { PageHeader } from "@/components/Layout";

export const Route = createFileRoute("/spray-pens")({
  head: () => ({ meta: [{ title: "Spray Pens & Accessories — Neeraj Essential Oil" }, { name: "description", content: "Pocket-size relief. Spray and go. 11 essential-oil spray pens, oil droppers, a Eucalyptus roll-on and a ₹150 diffuser." }, { property: "og:title", content: "Spray Pens & Accessories — Neeraj Essential Oil" }, { property: "og:description", content: "Pocket-size relief. Spray and go." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "/spray-pens" }] }),
  component: Pens,
});

function Pens() {
  const pens = PRODUCTS.filter((p) => p.category === "pens");
  const acc = PRODUCTS.filter((p) => p.category === "accessories");
  return (
    <>
      <PageHeader title="Spray Pens & Accessories" sub="Pocket-size relief. Spray and go." />
      <div className="container-x space-y-12 py-8">
        <section>
          <SectionTitle title="Spray Pens" sub="All 10 ml. Each pen matches one of our oils." />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">{pens.map((p) => (
            <div key={p.slug} className="flex min-w-0 flex-col gap-1"><ProductCard p={p} />{p.oilSlug && <Link to="/product/$slug" params={{ slug: p.oilSlug }} className="text-center text-xs text-forest underline">See the full-size oil</Link>}</div>
          ))}</div>
        </section>
        <section className="rounded-2xl bg-secondary/70 p-6 text-center">
          <h2 className="text-2xl">Pocket Kit — any three pens</h2>
          <p className="mt-1 text-sm text-muted-foreground">Choose three spray pens for your bag, desk or car. We'll confirm the price on WhatsApp.</p>
          <a className="btn btn-wa mt-4" href={waLink("Hello, I'd like a Pocket Kit of three spray pens: ")} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" />Ask for a Pocket Kit</a>
        </section>
        <section>
          <SectionTitle title="Roll-On, Droppers & Diffuser" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{acc.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
        </section>
        <section>
          <SectionTitle title="Travel & Gifting Shelf" sub="Small sizes and pens that travel well." />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{["lavender-spray-pen", "eucalyptus-spray-pen", "peppermint", "lavender"].map((s) => <ProductCard key={s} p={PRODUCTS.find((p) => p.slug === s)!} />)}</div>
          <div className="mt-4 text-center"><Link to="/combos" className="btn btn-outline">See Gift Boxes</Link></div>
        </section>
      </div>
    </>
  );
}
