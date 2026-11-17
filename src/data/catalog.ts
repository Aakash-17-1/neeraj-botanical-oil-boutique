// Central, editable store data. Change prices, sizes, combos and contact details here.
import eucalyptus from "@/assets/ing-eucalyptus.jpg";
import lavender from "@/assets/ing-lavender.jpg";
import lemongrass from "@/assets/ing-lemongrass.jpg";
import almond from "@/assets/ing-almond.jpg";
import camphor from "@/assets/ing-camphor.jpg";
import gaultheria from "@/assets/ing-gaultheria.jpg";
import citriodora from "@/assets/ing-citriodora.jpg";
import citronella from "@/assets/ing-citronella.jpg";
import clove from "@/assets/ing-clove.jpg";
import heena from "@/assets/ing-heena.jpg";
import olive from "@/assets/ing-olive.jpg";
import teatree from "@/assets/ing-teatree.jpg";
import peppermint from "@/assets/ing-peppermint.jpg";
import sandalwood from "@/assets/ing-sandalwood.jpg";
import rosemary from "@/assets/ing-rosemary.jpg";
import img_camphor_pen from "@/assets/products/camphor-pen.webp";
import img_citriodora_pen from "@/assets/products/citriodora-pen.webp";
import img_citronella_pen from "@/assets/products/citronella-pen.webp";
import img_eucalyptus_pen from "@/assets/products/eucalyptus-pen.webp";
import img_gaultheria_pen from "@/assets/products/gaultheria-pen.webp";
import img_henna_pen from "@/assets/products/henna-pen.webp";
import img_lavender_pen from "@/assets/products/lavender-pen.webp";
import img_lemongrass_pen from "@/assets/products/lemongrass-pen.webp";
import img_peppermint_pen from "@/assets/products/peppermint-pen.webp";
import img_rosemary_pen from "@/assets/products/rosemary-pen.webp";
import img_teatree_pen from "@/assets/products/teatree-pen.webp";
import img_eucalyptus_dropper from "@/assets/products/eucalyptus-dropper.webp";
import img_gaultheria_dropper from "@/assets/products/gaultheria-dropper.webp";
import img_diffuser from "@/assets/products/diffuser.webp";
import img_eucalyptus_roll_on from "@/assets/products/eucalyptus-roll-on.webp";
import roseWaterArtwork from "@/assets/natural-rose-water-artwork.jpg.asset.json";
import roseWaterHowTo from "@/assets/rose-water-how-to.jpg.asset.json";

export const BUSINESS = {
  name: "Neeraj Essential Oil",
  legalName: "M/s. Neeraj Essential Oil",
  tagline: "Pure Oils from the Nilgiris.",
  supporting: "Steam-distilled in Coonoor. Trusted for decades.",
  address: "Gynalaya, 51 Mount Pleasant Road, P.O. Box No. 21, Coonoor – 643 102, The Nilgiris, Tamil Nadu",
  shortAddress: "Coonoor – 643 102, Tamil Nadu",
  mobiles: ["+91 98422 94831", "+91 97518 23922"],
  whatsapp: "919751823922",
  whatsappDisplay: "+91 97518 23922",
  office: "(0423) 2206868",
  email: "neerajessentialoil@rediffmail.com",
  facebook: "https://facebook.com/neerajessentailoils",
  // Replace with the verified Google review link when available.
  googleReviewUrl: "https://share.google/edmICxOfJvDRivvFF",
  // UPI details supplied by the owner (Google Pay QR, ICICI).
  upiId: "neerajessentialoil4433@okicici",
  upiPayee: "Neeraj Essential Oil",
  // Set to a verified founding year to show the years-in-business counter; null hides it.
  foundedYear: null as number | null,
  quote1:
    "We are the largest supplier of these oils for many decades all over India and are known for our quality and commitment in this trade.",
  quote2:
    "We bring to you the natural treasures of our age old traditions, refined and pure to give you its natural health and goodness. These oils are natural and have been a part of our daily utility for ages and are to this day effectively used.",
};

export const waLink = (text: string) => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;

export type Category = "essential" | "aroma" | "wellness" | "pens" | "accessories";
export type Need = "cold" | "joint" | "hair" | "skin" | "insect" | "dental" | "relax" | "home";

export const NEEDS: { id: Need; label: string }[] = [
  { id: "cold", label: "Headache & Cold" },
  { id: "joint", label: "Joint & Muscle Pain" },
  { id: "hair", label: "Hair Care" },
  { id: "skin", label: "Skin Care" },
  { id: "insect", label: "Insect Repellent" },
  { id: "dental", label: "Dental Care" },
  { id: "relax", label: "Relaxation" },
];

/** compareAt: regular price before an offer (shows the saving). */
export type Size = { label: string; ml: number; price: number | null; compareAt?: number };
export type Product = {
  slug: string;
  name: string;
  subtitle?: string;
  category: Category;
  carrier?: boolean;
  mood?: string;
  description: string;
  uses: string[];
  howTo: string;
  needs: Need[];
  sizes: Size[];
  backdrop: string;
  /** Owner-supplied bottle photograph. Leave undefined to show the placeholder. */
  image?: string;
  imagePresentation?: "full-artwork";
  howToImage?: string;
  oilSlug?: string;
  comboEligible?: boolean;
};

const ES = [30, 60, 100, 200, 500];
const AR = [10, 30, 60, 100, 200];
const sz = (mls: number[], prices: number[]): Size[] => mls.map((ml, i) => ({ label: `${ml} ml`, ml, price: prices[i] }));

export const SAFETY = [
  "For external use only unless a qualified professional specifically advises otherwise.",
  "Always dilute with a carrier oil before applying to skin.",
  "Do a patch test before first use.",
  "Avoid contact with eyes and mucous membranes.",
  "Keep out of reach of children.",
  "Consult a doctor if pregnant, nursing or under medical care.",
];

export const PRODUCTS: Product[] = [
  { slug: "eucalyptus", name: "Eucalyptus", subtitle: "Nilgiri Ka Tel", category: "essential", mood: "Fresh and Clearing",
    description: "Steam-distilled from eucalyptus leaves, with a fresh, strong and somewhat medicinal aroma. Traditionally used in aromatherapy and topical preparations.",
    uses: ["Steam inhalation during seasonal colds", "Diluted chest and back rubs", "Room freshening"], howTo: "Add 2–3 drops to hot water for steam inhalation, or dilute a few drops in a carrier oil for massage.",
    needs: ["cold", "joint"], sizes: sz(ES, [130, 220, 350, 680, 1500]), backdrop: eucalyptus, comboEligible: true },
  { slug: "gaultheria", name: "Gaultheria", subtitle: "Wintergreen / Joint Pain Oil", category: "essential", mood: "Warm and Soothing",
    description: "Also known as Wintergreen Oil. Traditionally used in massage preparations for muscle and joint discomfort.",
    uses: ["Massage for tired muscles", "Comforting rubs after exertion"], howTo: "Dilute a few drops in a carrier oil and massage gently on the affected area.",
    needs: ["joint"], sizes: sz(ES, [120, 160, 250, 470, 1000]), backdrop: gaultheria, comboEligible: true },
  { slug: "lemon-grass", name: "Lemon Grass", subtitle: "Tea Oil", category: "essential", mood: "Bright and Uplifting",
    description: "A fresh, lemony and grassy aroma used in aromatherapy to freshen the air.",
    uses: ["Diffusing to freshen rooms", "Uplifting aromatherapy"], howTo: "Add 4–6 drops to a diffuser with water.",
    needs: ["home", "relax"], sizes: sz(ES, [140, 200, 350, 650, 1600]), backdrop: lemongrass, comboEligible: true },
  { slug: "citriodora", name: "Citriodora", subtitle: "Hair Oil", category: "essential", mood: "Clean and Revitalising",
    description: "Distilled from the lemon-scented gum tree and traditionally used in hair-care preparations.",
    uses: ["Adding to hair oils", "Scalp massage blends"], howTo: "Mix a few drops into your regular hair oil and massage into the scalp.",
    needs: ["hair"], sizes: sz(ES, [140, 200, 350, 650, 1600]), backdrop: citriodora, comboEligible: true },
  { slug: "almond", name: "Almond", subtitle: "Skin Care Oil", category: "essential", carrier: true, mood: "Soft and Nourishing",
    description: "A mild, nutty carrier oil for moisturising and everyday skin care.",
    uses: ["Moisturising skin", "Carrier for essential oils", "Hair conditioning"], howTo: "Apply a small amount to clean skin, or use as a base to dilute essential oils.",
    needs: ["skin", "hair"], sizes: sz([60, 100, 200, 500], [160, 210, 400, 700]), backdrop: almond, comboEligible: true },
  { slug: "java-citronella", name: "Java Citronella", subtitle: "Insect Repellent", category: "essential", mood: "Clear and Breezy",
    description: "A fresh, citrusy oil used as a natural insect repellent and room freshener.",
    uses: ["Keeping insects away", "Room freshening"], howTo: "Diffuse, or add a few drops to water and wipe surfaces; dilute well before skin use.",
    needs: ["insect", "home"], sizes: sz(ES, [140, 200, 350, 650, 1600]), backdrop: citronella, comboEligible: true },
  { slug: "clove", name: "Clove", subtitle: "Teeth Cleaning Oil", category: "essential", mood: "Warm and Spicy",
    description: "Derived from dried clove flower buds, with a warm, spicy aroma. Traditionally used in dental care.",
    uses: ["Traditional dental care", "Warming aromatherapy"], howTo: "Use only a tiny, diluted amount; do not swallow. Consult a dentist for tooth pain.",
    needs: ["dental"], sizes: sz(ES, [140, 200, 350, 670, 1600]), backdrop: clove, comboEligible: true },
  { slug: "heena", name: "Migraine Relief Oil", subtitle: "Heena", category: "essential", mood: "Cool and Calming",
    description: "A cooling blend of menthol, camphor, eucalyptus and peppermint, traditionally applied for a soothing feel during headaches.",
    uses: ["Applying a little to the temples and forehead", "Cooling inhalation"], howTo: "Rub a drop gently on the temples, keeping well away from the eyes.",
    needs: ["cold", "relax"], sizes: sz(ES, [140, 200, 350, 670, 1600]), backdrop: heena, comboEligible: true },
  { slug: "olive", name: "Olive", subtitle: "Massage Oil", category: "essential", carrier: true, mood: "Smooth and Comforting",
    description: "A mild, fruity carrier oil for massage and moisturising.",
    uses: ["Body massage", "Moisturising", "Carrier for essential oils"], howTo: "Warm slightly and massage into skin.",
    needs: ["skin", "joint"], sizes: sz([60, 100, 200, 500], [160, 210, 400, 700]), backdrop: olive, comboEligible: true },
  { slug: "camphor", name: "Camphor", subtitle: "Kapoor Ka Tel", category: "essential", mood: "Crisp and Cooling",
    description: "Derived from camphor wood, with a strong, crisp aroma.",
    uses: ["Diluted rubs", "Room freshening", "Steam inhalation"], howTo: "Dilute well before applying to skin; a few drops can be added to hot water for steam.",
    needs: ["cold", "joint"], sizes: sz([30, 60, 100, 200, 500], [100, 160, 210, 400, 700]), backdrop: camphor, comboEligible: true },
  { slug: "tea-tree", name: "Tea Tree", category: "aroma", mood: "Fresh and Purifying",
    description: "A fresh, herbal and woody aroma oil.", uses: ["Skin-care blends", "Purifying aromatherapy"], howTo: "Dilute 1–2 drops in a carrier oil or add to a diffuser.",
    needs: ["skin", "home"], sizes: sz(AR, [170, 480, 900, 1500, 2800]), backdrop: teatree, comboEligible: true },
  { slug: "peppermint", name: "Peppermint", category: "aroma", mood: "Cool and Energising",
    description: "From a hybrid mint, with a cooling, fresh character.", uses: ["Refreshing aromatherapy", "Cooling massage blends"], howTo: "Add a few drops to a diffuser, or dilute well for massage.",
    needs: ["cold", "relax", "home"], sizes: sz(AR, [170, 480, 900, 1500, 2800]), backdrop: peppermint, comboEligible: true },
  { slug: "sandalwood", name: "Sandalwood", category: "aroma", mood: "Calm and Grounding",
    description: "Steam-distilled from sandalwood chips and used in perfumery and cosmetics.", uses: ["Perfumery", "Calming aromatherapy", "Cosmetic blends"], howTo: "Diffuse, or dilute in a carrier oil for skin.",
    needs: ["relax", "skin", "home"], sizes: sz(AR, [170, 480, 900, 1500, 2800]), backdrop: sandalwood, comboEligible: true },
  { slug: "rosemary", name: "Rosemary", category: "aroma", mood: "Focused and Awakening",
    description: "Derived from the flowering tops, with a stimulating herbal and woody aroma.", uses: ["Hair-care blends", "Focusing aromatherapy"], howTo: "Add a few drops to hair oil, or diffuse while working.",
    needs: ["hair"], sizes: sz(AR, [170, 480, 900, 1500, 2800]), backdrop: rosemary, comboEligible: true },
  { slug: "lavender", name: "Lavender", category: "aroma", mood: "Peaceful and Restful",
    description: "Steam-distilled from flower spikes and used in perfume and aromatherapy.", uses: ["Restful aromatherapy before sleep", "Perfumery", "Skin-care blends"], howTo: "Diffuse in the evening, or add a drop to your pillow.",
    needs: ["relax", "skin", "home"], sizes: sz(AR, [150, 420, 800, 1300, 2400]), backdrop: lavender, comboEligible: true },
  { slug: "rose-water", name: "Natural Rose Water", subtitle: "120 ml", category: "wellness", mood: "Fresh and Hydrating",
    description: "A refreshing rose water for a soothing feel on skin, a gentle fragrance, and everyday skin and hair care.",
    uses: ["Refreshing the face and neck", "Everyday skin cleansing and hydration", "Natural skin and hair conditioning"],
    howTo: "Spray onto a clean face and neck. Allow it to absorb or gently pat dry. Use morning and night.",
    needs: ["skin"], sizes: [{ label: "120 ml", ml: 120, price: 200 }], backdrop: roseWaterArtwork.url,
    image: roseWaterArtwork.url, imagePresentation: "full-artwork", howToImage: roseWaterHowTo.url },
];

// Spray pens — all 10 ml. Edit prices here.
const penOils: [string, string, number, string][] = [
  ["Camphor", "camphor", 80, img_camphor_pen], ["Citriodora", "citriodora", 110, img_citriodora_pen], ["Citronella", "java-citronella", 110, img_citronella_pen],
  ["Eucalyptus", "eucalyptus", 80, img_eucalyptus_pen], ["Gaultheria", "gaultheria", 80, img_gaultheria_pen], ["Henna", "heena", 110, img_henna_pen],
  ["Lavender", "lavender", 170, img_lavender_pen], ["Lemon Grass", "lemon-grass", 110, img_lemongrass_pen], ["Peppermint", "peppermint", 170, img_peppermint_pen],
  ["Rosemary", "rosemary", 170, img_rosemary_pen], ["Tea Tree", "tea-tree", 170, img_teatree_pen],
];
for (const [n, oil, price, image] of penOils) {
  const base = PRODUCTS.find((p) => p.slug === oil)!;
  PRODUCTS.push({ slug: `${oil}-spray-pen`, name: `${n} Spray Pen`, subtitle: "10 ml", category: "pens", oilSlug: oil, mood: base.mood,
    description: `A pocket-size 10 ml spray pen of ${n} oil. Pocket-size relief. Spray and go.`, uses: base.uses, howTo: "Spray lightly on a handkerchief or pulse points away from the eyes.",
    needs: base.needs, sizes: [{ label: "10 ml", ml: 10, price }], backdrop: base.backdrop, image });
}
// Eucalyptus roll-on: single ₹80, or the 5-piece offer at ₹350 (regular ₹400).
export const ROLLON_UNIT = 80;
export const ROLLON_PACK = { qty: 5, price: 350 };
PRODUCTS.push(
  { slug: "eucalyptus-oil-roll-on", name: "Eucalyptus Oil Roll-On", subtitle: "10 ml", category: "accessories", oilSlug: "eucalyptus", mood: "Fresh and Clearing",
    description: "Eucalyptus oil in a handy 10 ml roll-on for easy application on the go.", uses: ["Rolling a little on the temples or chest", "Carrying in a bag for travel"], howTo: "Roll gently on the skin, keeping away from the eyes. Close the cap after use.",
    needs: ["cold"], sizes: [{ label: "Single (10 ml)", ml: 10, price: ROLLON_UNIT }, { label: `Pack of ${ROLLON_PACK.qty} (10 ml each)`, ml: 10 * ROLLON_PACK.qty, price: ROLLON_PACK.price, compareAt: ROLLON_UNIT * ROLLON_PACK.qty }],
    backdrop: eucalyptus, image: img_eucalyptus_roll_on },
  { slug: "eucalyptus-oil-dropper", name: "Eucalyptus Oil Dropper", subtitle: "10 ml", category: "accessories", oilSlug: "eucalyptus", description: "Eucalyptus oil in a convenient 10 ml dropper bottle.", uses: ["Measured application"], howTo: "Dispense drop by drop.", needs: ["cold"], sizes: [{ label: "10 ml", ml: 10, price: 80 }], backdrop: eucalyptus, image: img_eucalyptus_dropper },
  { slug: "gaultheria-oil-dropper", name: "Gaultheria Oil Dropper", subtitle: "10 ml", category: "accessories", oilSlug: "gaultheria", description: "Gaultheria oil in a convenient 10 ml dropper bottle.", uses: ["Measured application"], howTo: "Dispense drop by drop.", needs: ["joint"], sizes: [{ label: "10 ml", ml: 10, price: 80 }], backdrop: gaultheria, image: img_gaultheria_dropper },
  { slug: "essential-oil-diffuser", name: "Essential Oil Diffuser", category: "accessories", description: "A ceramic diffuser to fill your room with the fragrance of your favourite oil.", uses: ["Home fragrance", "Aromatherapy"], howTo: "Add water and a few drops of oil as directed on the diffuser.", needs: ["home", "relax"], sizes: [{ label: "Diffuser", ml: 0, price: 150 }], backdrop: lavender, image: img_diffuser },
);

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const minPrice = (p: Product) => {
  const prices = p.sizes.map((s) => s.price).filter((x): x is number => x != null);
  return prices.length ? Math.min(...prices) : null;
};
export const perMl = (s: Size) => (s.price != null && s.ml > 0 ? s.price / s.ml : null);
export const bestValueIndex = (p: Product) => {
  let best = -1, v = Infinity;
  p.sizes.forEach((s, i) => { const x = perMl(s); if (x != null && x < v) { v = x; best = i; } });
  return p.sizes.length > 1 ? best : -1;
};
/** Percent saving per ml versus the smallest size. */
export const savingVsSmallest = (p: Product, i: number) => {
  const a = perMl(p.sizes[0]), b = perMl(p.sizes[i]);
  return a && b ? Math.round((1 - b / a) * 100) : 0;
};
export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

// Combos — each uses the smallest size of each oil. COMBO_PRICES are editable bundle prices (null = priced on WhatsApp).
export const COMBO_PRICES: Record<string, number | null> = {
  "cold-headache-kit": null, "hair-care-kit": null, "joint-pain-kit": null, "relax-set": null, "home-fresh-kit": null,
};
export type Combo = { slug: string; name: string; items: string[]; note: string };
export const COMBOS: Combo[] = [
  { slug: "cold-headache-kit", name: "Cold & Headache Kit", items: ["eucalyptus", "camphor", "heena"], note: "For seasonal comfort" },
  { slug: "hair-care-kit", name: "Hair Care Kit", items: ["citriodora", "almond", "rosemary"], note: "A traditional hair ritual" },
  { slug: "joint-pain-kit", name: "Joint Pain Kit", items: ["gaultheria", "eucalyptus", "camphor"], note: "For massage after long days" },
  { slug: "relax-set", name: "Relax Set", items: ["lavender", "peppermint", "tea-tree"], note: "Unwind at home" },
  { slug: "home-fresh-kit", name: "Home Fresh Kit", items: ["java-citronella", "lemon-grass", "lavender"], note: "Fresh, insect-free rooms" },
];
export const comboOriginal = (items: string[]) => items.reduce((s, slug) => s + (getProduct(slug)?.sizes[0].price ?? 0), 0);
export const comboPrice = (c: Combo) => COMBO_PRICES[c.slug] ?? null;

// Discount codes — the owner confirms the final discount on WhatsApp.
export const DISCOUNT_RULES: Record<string, { label: string; percent: number; minSubtotal?: number }> = {
  FIRSTORDER: { label: "First order", percent: 0 },
};
export const FIRST_ORDER_CODE = "FIRSTORDER";
