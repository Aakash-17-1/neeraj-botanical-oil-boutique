import { COMBOS, bottleImageForSize, comboPrice, comboProducts, giftBoxProducts, giftBoxSize } from "@/data/catalog";
import type { CartItem } from "@/lib/cart";

/** Upgrade saved gift boxes only; leave ordinary bottles and their saved prices untouched. */
export function reconcileGiftBoxes(items: CartItem[]) {
  return items.flatMap((item): CartItem[] => {
    if (item.kind !== "combo" || item.key.includes("30ml-v2")) return [item];
    const curated = COMBOS.find((combo) => combo.slug === item.slug);
    if (curated) {
      const contents = comboProducts(curated);
      const first = contents[0];
      if (!first || contents.length !== curated.items.length) return [];
      return [{ ...item, key: `combo|${curated.slug}|30ml-v2`, name: curated.name, variant: "30 ml gift box", unitPrice: comboPrice(curated) ?? contents.reduce((sum, { size }) => sum + (size.price ?? 0), 0), image: bottleImageForSize(first.product, 30) ?? first.product.backdrop, contents: contents.map(({ product }) => `${product.name} 30 ml`) }];
    }
    if (item.slug !== "build-your-own-box") return [item];
    const slugs = item.key.split("|")[1]?.split("+") ?? [];
    const selected = giftBoxProducts().filter((product) => slugs.includes(product.slug));
    const first = selected[0];
    if (!first || selected.length !== 3) return [];
    return [{ ...item, key: `box|30ml-v2|${[...slugs].sort().join("+")}`, variant: "30 ml gift box", unitPrice: selected.reduce((sum, product) => sum + (giftBoxSize(product)?.price ?? 0), 0), image: bottleImageForSize(first, 30) ?? first.backdrop, contents: selected.map((product) => `${product.name} 30 ml`) }];
  });
}