import { describe, expect, it } from "vitest";
import { bottleImageForSize, getProduct } from "@/data/catalog";

describe("owner-supplied bottle photos", () => {
  it.each([
    ["rosemary", [10, 30, 60, 100, 200]],
    ["almond", [60, 100, 200, 500]],
    ["olive", [60, 100, 200, 500]],
  ] as const)("selects the exact %s photo for every catalogue size", (slug, sizes) => {
    const product = getProduct(slug);
    if (!product) throw new Error(`Missing ${slug}`);
    expect(product.sizes.map((size) => size.ml)).toEqual(sizes);
    for (const ml of sizes) {
      const photo = bottleImageForSize(product, ml);
      expect(photo?.endsWith(`${slug}_${ml}ml.png`)).toBe(true);
      expect(photo).toBe(product.variantImages?.[ml]);
    }
    expect(new Set(sizes.map((ml) => bottleImageForSize(product, ml))).size).toBe(sizes.length);
  });
});