import { describe, expect, it } from "vitest";
import { getProduct, perMl, savingVsSmallest, bestValueIndex, minPrice } from "@/data/catalog";
import { makeOrderId, isValidMobile, isValidPin, upiUri } from "@/lib/order";

describe("store rules", () => {
  it("eucalyptus prices match the catalogue", () => {
    expect(getProduct("eucalyptus")!.sizes.map((s) => s.price)).toEqual([130, 220, 350, 680, 1500]);
  });
  it("lavender 10 ml is ₹150", () => {
    expect(getProduct("lavender")!.sizes[0]).toMatchObject({ ml: 10, price: 150 });
  });
  it("eucalyptus per-ml and 500 ml saving", () => {
    const p = getProduct("eucalyptus")!;
    expect(perMl(p.sizes[0])!.toFixed(2)).toBe("4.33");
    expect(perMl(p.sizes[2])).toBe(3.5);
    expect(perMl(p.sizes[4])).toBe(3);
    expect(savingVsSmallest(p, 4)).toBe(31);
    expect(bestValueIndex(p)).toBe(4);
  });
  it("diffuser is ₹120 and spray pens are unpriced", () => {
    expect(minPrice(getProduct("essential-oil-diffuser")!)).toBe(120);
    expect(minPrice(getProduct("eucalyptus-spray-pen")!)).toBeNull();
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
    expect(upiUri("a@okicici", "Neeraj Essential Oils", "350", "NE-1")).toBe(
      "upi://pay?pa=a%40okicici&pn=Neeraj%20Essential%20Oils&am=350&tn=NE-1&cu=INR",
    );
  });
});
