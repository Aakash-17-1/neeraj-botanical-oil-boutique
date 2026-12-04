import { describe, expect, it } from "vitest";
import {
  PRODUCTS,
  SPRAY_PEN_FEATURES,
  SPRAY_PEN_SAFETY,
  getProduct,
  safetyForProduct,
} from "@/data/catalog";

const pen = (slug: string) => getProduct(`${slug}-spray-pen`)!;

const expectedUses: Record<string, string[]> = {
  eucalyptus: [
    "Aromatic surroundings",
    "Traditional comfort during headaches, colds and body pain",
    "Traditional comfort for rheumatism-related discomfort",
    "Traditional comfort during mild fever and throat pain",
    "Traditional comfort for chest congestion",
    "Sanitising surroundings",
  ],
  gaultheria: [
    "Traditional comfort for joint pain",
    "Traditional comfort for muscular pain",
    "Traditional comfort for arthritis, rheumatic pain and knee pain",
    "Traditional comfort for spondylosis-related discomfort",
    "Traditional comfort for frozen shoulders",
  ],
  "lemon-grass": [
    "Aromatic surroundings",
    "Traditional relaxation during stress",
    "Traditional wellness support during anxiety or depression",
    "Traditional comfort for joint pain",
  ],
  camphor: [
    "Aromatic surroundings",
    "Traditional comfort for chest congestion",
    "Traditional comfort during colds and body pain",
    "Traditional sleep-related relaxation",
    "Traditional comfort during headaches",
  ],
  "java-citronella": [
    "Aromatic surroundings",
    "Traditional insect-repellent use",
    "Deodorising",
    "Air freshening",
    "Helping eliminate unpleasant odours",
  ],
  heena: [
    "Traditional comfort for one-sided headaches",
    "Traditional comfort for sinus-related discomfort",
    "Traditional comfort for migraine-related discomfort",
  ],
  "tea-tree": [
    "Traditional soothing care for skin irritation",
    "Traditional skin-related care",
    "Traditional care for the appearance of acne scars",
    "Traditional soothing care after insect bites",
    "Traditional skin care around minor wounds",
  ],
  rosemary: [
    "Aromatic surroundings",
    "Traditional support for alertness",
    "Traditional calming use",
    "Traditional memory-related wellness",
    "Traditional hair-growth wellness",
  ],
  peppermint: [
    "Aromatic surroundings",
    "Traditional natural pain-relief use",
    "Traditional muscle relaxation",
    "Cooling effect",
  ],
  lavender: [
    "Aromatic surroundings",
    "Traditional insect-repellent use",
    "Traditional relaxation",
    "Traditional sleep-related relaxation",
    "Traditional wellness support during stress and anxiety",
  ],
};

describe("spray pen poster content", () => {
  it.each(Object.entries(expectedUses))("%s has the supplied uses in readable individual bullets", (slug, uses) => {
    expect(pen(slug).uses).toEqual(uses);
    expect(pen(slug).description.length).toBeGreaterThan(45);
  });

  it("keeps the dengue poster claim out of the Eucalyptus spray pen pending verification", () => {
    expect(JSON.stringify(pen("eucalyptus"))).not.toMatch(/dengue/i);
  });

  it("gives Gaultheria its three direct-application steps in order", () => {
    expect(pen("gaultheria").applications).toEqual([
      "Apply a carrier oil to the affected area first, and then spray.",
      "Massage gently.",
      "Keep the affected area warm with clothing or a blanket, away from flames and heat sources.",
    ]);
    expect(pen("gaultheria").sprayPenMode).toBe("direct");
  });

  it.each(["heena", "peppermint"])("%s requires covered eyes before forehead spraying", (slug) => {
    expect(pen(slug).applications).toEqual(["Cover your eyes completely before spraying onto your forehead."]);
    expect(pen(slug).sprayPenMode).toBe("direct");
  });

  it.each(["eucalyptus", "lemon-grass", "camphor", "java-citronella", "rosemary", "lavender"])("%s is explicitly limited to aromatic surroundings", (slug) => {
    expect(pen(slug).sprayPenMode).toBe("aromatic");
    expect(pen(slug).applications?.join(" ")).toMatch(/Do not spray directly onto skin, face or body/i);
  });

  it("does not invent a direct Tea Tree skin or wound spray method", () => {
    expect(pen("tea-tree").sprayPenMode).toBe("label-directed");
    expect(pen("tea-tree").applications?.join(" ")).toMatch(/no direct spray application method/i);
  });

  it("does not apply generic pulse-point directions to any spray pen", () => {
    const pens = PRODUCTS.filter((p) => p.category === "pens");
    for (const product of pens) {
      expect(`${product.howTo} ${product.whereToUse}`).not.toMatch(/pulse points/i);
      expect(product.sprayPenMode).toBeDefined();
    }
    expect(new Set(pens.map((p) => p.description)).size).toBe(pens.length);
  });

  it("keeps spray-pen-only application modes off every other product category", () => {
    for (const product of PRODUCTS.filter((p) => p.category !== "pens")) {
      expect(product.sprayPenMode).toBeUndefined();
    }
  });

  it("includes every supplied shared feature without claiming a named certification", () => {
    expect(SPRAY_PEN_FEATURES.map((feature) => feature.label)).toEqual([
      "Easy to refill and reuse",
      "Easy to carry",
      "Portable spray format",
      "Powerful oil spray",
      "Pure essential and aroma oils",
      "Quality & certificates",
      "Perfect gift set",
      "Multi-purpose use",
      "Mobile-holder spray",
      "Organic odour spray",
    ]);
    expect(JSON.stringify(SPRAY_PEN_FEATURES)).toMatch(/No specific certification is claimed/i);
  });

  it("shows inflammable and child warnings only in the spray-pen safety guidance", () => {
    expect(SPRAY_PEN_SAFETY.join(" ")).toMatch(/Inflammable/i);
    expect(SPRAY_PEN_SAFETY.join(" ")).toMatch(/Keep away from children/i);
    expect(safetyForProduct(pen("camphor"))).toEqual(SPRAY_PEN_SAFETY);
    expect(safetyForProduct(getProduct("eucalyptus")!)).not.toEqual(SPRAY_PEN_SAFETY);
  });
});
