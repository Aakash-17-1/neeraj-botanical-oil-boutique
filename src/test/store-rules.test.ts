import { describe, expect, it } from "vitest";
import { getProduct, perMl, savingVsSmallest, bestValueIndex, minPrice } from "@/data/catalog";
import { cartSubtotal } from "@/lib/cart";
import { makeOrderId, isValidMobile, isValidPin, upiUri } from "@/lib/order";

describe("store rules", () => {
  it("eucalyptus prices match the catalogue", () => {
    expect(getProduct("eucalyptus")!.sizes.map((s) => s.price)).toEqual([130, 220, 350, 680, 1500]);
  });
  it("lavender 10 ml is ₹150", () => {
    expect(getProduct("lavender")!.sizes[0]).toMatchObject({ ml: 10, price: 150 });
  });
  it("lavender maps all five bottle sizes to their uploaded photos", () => {
    const lavender = getProduct("lavender")!;
    for (const ml of [10, 30, 60, 100, 200]) {
      expect(lavender.variantImages?.[ml]?.endsWith(`lavender_${ml}ml.png`)).toBe(true);
    }
  });
  it("lemon grass 200 ml shows its own bottle photo", () => {
    const lg = getProduct("lemon-grass")!;
    expect(lg.variantImages?.[200]?.endsWith("lemon-grass_200ml.png")).toBe(true);
  });
  it("eucalyptus per-ml and 500 ml saving", () => {
    const p = getProduct("eucalyptus")!;
    expect(perMl(p.sizes[0])!.toFixed(2)).toBe("4.33");
    expect(perMl(p.sizes[2])).toBe(3.5);
    expect(perMl(p.sizes[4])).toBe(3);
    expect(savingVsSmallest(p, 4)).toBe(31);
    expect(bestValueIndex(p)).toBe(4);
  });
  it("diffuser is ₹150", () => {
    expect(minPrice(getProduct("essential-oil-diffuser")!)).toBe(150);
  });
  it("Natural Rose Water is listed as 120 ml for ₹200", () => {
    expect(getProduct("rose-water")).toMatchObject({
      name: "Natural Rose Water",
      category: "wellness",
      sizes: [{ label: "120 ml", ml: 120, price: 200 }],
      imagePresentation: "full-artwork",
    });
  });
  it("maps supplied 50 ml cutouts to the existing 60 ml variants", () => {
    const matches = [
      ["camphor", "camphor_60ml.png"],
      ["citriodora", "citriodora_60ml.png"],
      ["java-citronella", "citronella_60ml.png"],
      ["clove", "clove_60ml.png"],
      ["eucalyptus", "eucalyptus_60ml.png"],
      ["gaultheria", "gaultheria_60ml.png"],
      ["heena", "heena_60ml.png"],
      ["lemon-grass", "lemon-grass_60ml.png"],
    ] as const;
    for (const [slug, filename] of matches) {
      expect(getProduct(slug)?.variantImages?.[60]?.endsWith(filename)).toBe(true);
    }
  });
  it("spray pen prices", () => {
    const pr = (s: string) => getProduct(`${s}-spray-pen`)!.sizes[0];
    expect(pr("camphor")).toMatchObject({ ml: 10, price: 80 });
    expect(pr("citriodora").price).toBe(110);
    expect(pr("java-citronella").price).toBe(110);
    expect(pr("eucalyptus").price).toBe(80);
    expect(pr("gaultheria").price).toBe(80);
    expect(pr("heena").price).toBe(110);
    expect(pr("lavender").price).toBe(170);
    expect(pr("lemon-grass").price).toBe(110);
    expect(pr("peppermint").price).toBe(170);
    expect(pr("rosemary").price).toBe(170);
    expect(pr("tea-tree").price).toBe(170);
  });
  it("droppers are ₹80", () => {
    expect(minPrice(getProduct("eucalyptus-oil-dropper")!)).toBe(80);
    expect(minPrice(getProduct("gaultheria-oil-dropper")!)).toBe(80);
  });
  it("roll-on: single ₹80, five for ₹350 saving ₹50, no double discount", () => {
    const [one, five] = getProduct("eucalyptus-oil-roll-on")!.sizes;
    expect(one.price).toBe(80);
    expect(five.price).toBe(350);
    expect(five.compareAt! - five.price!).toBe(50);
    const items = [
      { key: "a", slug: "r", name: "r", variant: one.label, unitPrice: one.price, qty: 2, image: "", kind: "product" as const },
      { key: "b", slug: "r", name: "r", variant: five.label, unitPrice: five.price, qty: 1, image: "", kind: "product" as const },
    ];
    expect(cartSubtotal(items)).toBe(510);
  });
  it("order id format NE-YYYYMMDD-4 digits", () => {
    expect(makeOrderId(new Date(2026, 10, 12), () => 0.4821)).toBe("NE-20261112-4821");
  });
  it("validates mobile and PIN", () => {
    expect(isValidMobile("9842294831")).toBe(true);
    expect(isValidMobile("12345")).toBe(false);
    expect(isValidPin("643102")).toBe(true);
    expect(isValidPin("04310")).toBe(false);
  });
  it("UPI link uses owner UPI id and order", () => {
    expect(upiUri("a@okicici", "Neeraj Essential Oil", "350", "NE-1")).toBe(
      "upi://pay?pa=a%40okicici&pn=Neeraj%20Essential%20Oil&am=350&tn=NE-1&cu=INR",
    );
  });
});

import { buildOrderMessage, cartRewardProgress, discountPercent, orderTotals } from "@/lib/order";
import { BUSINESS, INSTAGRAM_POSTS, PRODUCTS as P2 } from "@/data/catalog";
import { FAQS } from "@/data/faqs";
describe("checkout pricing", () => {
  it("applies tiered discounts: 0% <=500, 5% >500, 10% >1000, 15% >2000, 20% >3000", () => {
    expect(discountPercent(500)).toBe(0);
    expect(discountPercent(501)).toBe(5);
    expect(discountPercent(1000)).toBe(5);
    expect(discountPercent(1001)).toBe(10);
    expect(discountPercent(2000)).toBe(10);
    expect(discountPercent(2001)).toBe(15);
    expect(discountPercent(3000)).toBe(15);
    expect(discountPercent(3001)).toBe(20);
  });
  it("charges ₹100 shipping up to ₹2000 and free shipping above ₹2000", () => {
    expect(orderTotals(450)).toEqual({ subtotal: 450, percent: 0, discount: 0, shipping: 100, payable: 550 });
    expect(orderTotals(800)).toEqual({ subtotal: 800, percent: 5, discount: 40, shipping: 100, payable: 860 });
    expect(orderTotals(1500)).toEqual({ subtotal: 1500, percent: 10, discount: 150, shipping: 100, payable: 1450 });
    expect(orderTotals(2000)).toEqual({ subtotal: 2000, percent: 10, discount: 200, shipping: 100, payable: 1900 });
    expect(orderTotals(2001)).toEqual({ subtotal: 2001, percent: 15, discount: 300, shipping: 0, payable: 1701 });
    expect(orderTotals(2400)).toEqual({ subtotal: 2400, percent: 15, discount: 360, shipping: 0, payable: 2040 });
    expect(orderTotals(3500)).toEqual({ subtotal: 3500, percent: 20, discount: 700, shipping: 0, payable: 2800 });
  });
  it("tracks cart progress bar milestones toward next discount and free shipping", () => {
    expect(cartRewardProgress(400)).toMatchObject({ currentPercent: 0, freeShipping: false, nextTier: { over: 500, percent: 5, needed: 101, unlocksFreeShipping: false } });
    expect(cartRewardProgress(1500)).toMatchObject({ currentPercent: 10, freeShipping: false, nextTier: { over: 2000, percent: 15, needed: 501, unlocksFreeShipping: true } });
    expect(cartRewardProgress(2500)).toMatchObject({ currentPercent: 15, freeShipping: true, nextTier: { over: 3000, percent: 20, needed: 501, unlocksFreeShipping: false } });
    expect(cartRewardProgress(3500)).toMatchObject({ currentPercent: 20, freeShipping: true, nextTier: null, progressPercent: 100 });
  });
  it("almond has no 30ml", () => {
    const a = P2.find((p) => p.slug === "almond")!;
    expect(a.sizes.map((s) => s.price)).toEqual([160, 210, 400, 700]);
  });
});

describe("store updates", () => {
  it("places Eucalyptus Double Distilled Oil right after Eucalyptus Oil with confirmed prices, process description and all 5 photos", () => {
    const eucIdx = P2.findIndex((p) => p.slug === "eucalyptus");
    const ddIdx = P2.findIndex((p) => p.slug === "eucalyptus-double-distilled");
    expect(ddIdx).toBe(eucIdx + 1);
    const euc = P2[eucIdx];
    const dd = P2[ddIdx];
    expect(dd).toMatchObject({
      name: "Eucalyptus Double Distilled Oil",
      category: "essential",
      badge: "Double Distilled",
      uses: euc.uses,
      howTo: euc.howTo,
      applications: euc.applications,
      whereToUse: euc.whereToUse,
    });
    expect(dd.description).toMatch(/distillation fractionating unit.*colourless.*stronger aroma/i);
    expect(dd.sizes.map((s) => s.ml)).toEqual([30, 60, 100, 200, 500]);
    expect(dd.sizes.map((s) => s.price)).toEqual([150, 280, 450, 850, 2000]);
    for (const ml of [30, 60, 100, 200, 500]) {
      expect(dd.variantImages?.[ml]?.endsWith(`eucalyptus-dd_${ml}ml.png`)).toBe(true);
    }
  });

  it("updates payment FAQ and removes Pay after delivery from order message", () => {
    const payFaq = FAQS.find((f) => f.q === "How do I pay?");
    expect(payFaq?.a).toMatch(/UPI app at checkout.*payment screenshot on WhatsApp/i);
    expect(FAQS.some((f) => /pay after/i.test(`${f.q} ${f.a}`))).toBe(false);
    const msg = buildOrderMessage({
      id: "NE-20261203-1234",
      c: { name: "Test", mobile: "9842294831", house: "1", street: "Main", area: "Coonoor", city: "Coonoor", state: "Tamil Nadu", pin: "643102" },
      items: [{ key: "eucalyptus|30 ml", slug: "eucalyptus", name: "Eucalyptus", variant: "30 ml", unitPrice: 130, qty: 1, image: "", kind: "product" }],
      subtotal: 130,
      hasUnpriced: false,
    });
    expect(msg).not.toMatch(/pay after delivery/i);
    expect(msg).toMatch(/Payment screenshot attached below/i);
  });

  it("configures Instagram link and 6 gallery posts while keeping existing Google review & UPI details", () => {
    expect(BUSINESS.instagram).toBe("https://www.instagram.com/neerajessentialoil");
    expect(INSTAGRAM_POSTS).toHaveLength(6);
    expect(BUSINESS.googleReviewUrl).toBe("https://share.google/edmICxOfJvDRivvFF");
    expect(BUSINESS.upiId).toBe("neerajessentialoil4433@okicici");
  });

  it("populates authentic uses, applications and whereToUse for all essential and aroma oils without cure claims", () => {
    const slugs = [
      "eucalyptus", "eucalyptus-double-distilled", "gaultheria", "lemon-grass", "citriodora",
      "almond", "java-citronella", "clove", "heena", "olive", "camphor",
      "tea-tree", "peppermint", "sandalwood", "rosemary", "lavender",
    ];
    for (const slug of slugs) {
      const p = getProduct(slug)!;
      expect(p.uses.length).toBeGreaterThanOrEqual(2);
      expect(p.applications && p.applications.length).toBeGreaterThanOrEqual(1);
      expect(p.whereToUse && p.whereToUse.length).toBeGreaterThan(15);
      const combined = `${p.uses.join(" ")} ${p.howTo} ${(p.applications ?? []).join(" ")} ${p.whereToUse ?? ""}`;
      expect(combined).not.toMatch(/alzheimer|\bcures?\b/i);
    }
    expect(getProduct("gaultheria")!.applications?.join(" ")).toMatch(/2 to 3 drops.*coconut oil/i);
    expect(getProduct("citriodora")!.applications?.join(" ")).toMatch(/100 ml/i);
    expect(getProduct("rosemary")!.applications?.join(" ")).toMatch(/5 drops/i);
    expect(getProduct("peppermint")!.applications?.join(" ")).toMatch(/lavender/i);
    expect(getProduct("lavender")!.applications?.join(" ")).toMatch(/mattress/i);
  });
});
