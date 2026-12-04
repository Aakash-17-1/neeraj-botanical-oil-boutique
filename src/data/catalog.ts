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
import camphor30 from "@/assets/bottles/camphor_30ml.png.asset.json";
import camphor60 from "@/assets/bottles/camphor_60ml.png.asset.json";
import camphor100 from "@/assets/bottles/camphor_100ml.png.asset.json";
import camphor200 from "@/assets/bottles/camphor_200ml.png.asset.json";
import camphor500 from "@/assets/bottles/camphor_500ml.png.asset.json";
import citriodora30 from "@/assets/bottles/citriodora_30ml.png.asset.json";
import citriodora60 from "@/assets/bottles/citriodora_60ml.png.asset.json";
import citriodora100 from "@/assets/bottles/citriodora_100ml.png.asset.json";
import citriodora200 from "@/assets/bottles/citriodora_200ml.png.asset.json";
import citriodora500 from "@/assets/bottles/citriodora_500ml.png.asset.json";
import citronella30 from "@/assets/bottles/citronella_30ml.png.asset.json";
import citronella60 from "@/assets/bottles/citronella_60ml.png.asset.json";
import citronella100 from "@/assets/bottles/citronella_100ml.png.asset.json";
import citronella200 from "@/assets/bottles/citronella_200ml.png.asset.json";
import citronella500 from "@/assets/bottles/citronella_500ml.png.asset.json";
import clove30 from "@/assets/bottles/clove_30ml.png.asset.json";
import clove60 from "@/assets/bottles/clove_60ml.png.asset.json";
import clove100 from "@/assets/bottles/clove_100ml.png.asset.json";
import clove200 from "@/assets/bottles/clove_200ml.png.asset.json";
import clove500 from "@/assets/bottles/clove_500ml.png.asset.json";
import eucalyptus30 from "@/assets/bottles/eucalyptus_30ml.png.asset.json";
import eucalyptus60 from "@/assets/bottles/eucalyptus_60ml.png.asset.json";
import eucalyptus100 from "@/assets/bottles/eucalyptus_100ml.png.asset.json";
import eucalyptus200 from "@/assets/bottles/eucalyptus_200ml.png.asset.json";
import eucalyptus500 from "@/assets/bottles/eucalyptus_500ml.png.asset.json";
import eucalyptusDd30 from "@/assets/bottles/eucalyptus-dd_30ml.png.asset.json";
import eucalyptusDd60 from "@/assets/bottles/eucalyptus-dd_60ml.png.asset.json";
import eucalyptusDd100 from "@/assets/bottles/eucalyptus-dd_100ml.png.asset.json";
import eucalyptusDd200 from "@/assets/bottles/eucalyptus-dd_200ml.png.asset.json";
import eucalyptusDd500 from "@/assets/bottles/eucalyptus-dd_500ml.png.asset.json";
import gaultheria30 from "@/assets/bottles/gaultheria_30ml.png.asset.json";
import gaultheria60 from "@/assets/bottles/gaultheria_60ml.png.asset.json";
import gaultheria100 from "@/assets/bottles/gaultheria_100ml.png.asset.json";
import gaultheria200 from "@/assets/bottles/gaultheria_200ml.png.asset.json";
import gaultheria500 from "@/assets/bottles/gaultheria_500ml.png.asset.json";
import heena30 from "@/assets/bottles/heena_30ml.png.asset.json";
import heena60 from "@/assets/bottles/heena_60ml.png.asset.json";
import heena100 from "@/assets/bottles/heena_100ml.png.asset.json";
import heena200 from "@/assets/bottles/heena_200ml.png.asset.json";
import heena500 from "@/assets/bottles/heena_500ml.png.asset.json";
import lemonGrass30 from "@/assets/bottles/lemon-grass_30ml.png.asset.json";
import lemonGrass60 from "@/assets/bottles/lemon-grass_60ml.png.asset.json";
import lemonGrass100 from "@/assets/bottles/lemon-grass_100ml.png.asset.json";
import lemonGrass200 from "@/assets/bottles/lemon-grass_200ml_v2.png.asset.json";
import lemonGrass500 from "@/assets/bottles/lemon-grass_500ml.png.asset.json";
import lavender10 from "@/assets/bottles/lavender_10ml.png.asset.json";
import lavender30 from "@/assets/bottles/lavender_30ml.png.asset.json";
import lavender60 from "@/assets/bottles/lavender_60ml.png.asset.json";
import lavender100 from "@/assets/bottles/lavender_100ml.png.asset.json";
import lavender200 from "@/assets/bottles/lavender_200ml.png.asset.json";
import peppermint10 from "@/assets/bottles/peppermint_10ml.png.asset.json";
import peppermint30 from "@/assets/bottles/peppermint_30ml.png.asset.json";
import peppermint60 from "@/assets/bottles/peppermint_60ml.png.asset.json";
import peppermint100 from "@/assets/bottles/peppermint_100ml.png.asset.json";
import peppermint200 from "@/assets/bottles/peppermint_200ml.png.asset.json";
import rosemary10 from "@/assets/bottles/rosemary_10ml.png.asset.json";
import rosemary30 from "@/assets/bottles/rosemary_30ml.png.asset.json";
import sandalwood10 from "@/assets/bottles/sandalwood_10ml.png.asset.json";
import sandalwood30 from "@/assets/bottles/sandalwood_30ml.png.asset.json";
import sandalwood60 from "@/assets/bottles/sandalwood_60ml.png.asset.json";
import sandalwood100 from "@/assets/bottles/sandalwood_100ml.png.asset.json";
import sandalwood200 from "@/assets/bottles/sandalwood_200ml.png.asset.json";
import teaTree10 from "@/assets/bottles/tea-tree_10ml.png.asset.json";
import teaTree30 from "@/assets/bottles/tea-tree_30ml.png.asset.json";
import teaTree60 from "@/assets/bottles/tea-tree_60ml.png.asset.json";
import teaTree100 from "@/assets/bottles/tea-tree_100ml.png.asset.json";
import teaTree200 from "@/assets/bottles/tea-tree_200ml.png.asset.json";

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
  instagram: "https://www.instagram.com/neerajessentialoil",
  instagramHandle: "@neerajessentialoil",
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
  badge?: string;
  note?: string;
  category: Category;
  carrier?: boolean;
  mood?: string;
  description: string;
  uses: string[];
  howTo: string;
  /** Step-by-step traditional applications from the owner's usage leaflets. */
  applications?: string[];
  /** Clear summary of where and how the oil is meant to be applied (Terms & Conditions guidance). */
  whereToUse?: string;
  needs: Need[];
  sizes: Size[];
  backdrop: string;
  /** Owner-supplied bottle photograph. Leave undefined to show the placeholder. */
  image?: string;
  /** Product silhouette category used by the shared image renderer for natural scale and grounding. */
  imageForm?: "oil-bottle" | "spray-pen" | "roll-on" | "dropper" | "diffuser";
  /** Owner-supplied transparent bottle cutouts keyed by catalogue size in ml. */
  variantImages?: Partial<Record<number, string>>;
  imagePresentation?: "full-artwork";
  /** Optional placeholder icon shown until product photos are added. */
  placeholderIcon?: "leaf";
  howToImage?: string;
  oilSlug?: string;
  comboEligible?: boolean;
  /** Spray-pen-only guidance: never infer body application from an oil's traditional uses. */
  sprayPenMode?: "aromatic" | "direct" | "label-directed";
};

const bottleImages = {
  camphor: { 30: camphor30.url, 60: camphor60.url, 100: camphor100.url, 200: camphor200.url, 500: camphor500.url },
  citriodora: { 30: citriodora30.url, 60: citriodora60.url, 100: citriodora100.url, 200: citriodora200.url, 500: citriodora500.url },
  "java-citronella": { 30: citronella30.url, 60: citronella60.url, 100: citronella100.url, 200: citronella200.url, 500: citronella500.url },
  clove: { 30: clove30.url, 60: clove60.url, 100: clove100.url, 200: clove200.url, 500: clove500.url },
  eucalyptus: { 30: eucalyptus30.url, 60: eucalyptus60.url, 100: eucalyptus100.url, 200: eucalyptus200.url, 500: eucalyptus500.url },
  "eucalyptus-double-distilled": { 30: eucalyptusDd30.url, 60: eucalyptusDd60.url, 100: eucalyptusDd100.url, 200: eucalyptusDd200.url, 500: eucalyptusDd500.url },
  gaultheria: { 30: gaultheria30.url, 60: gaultheria60.url, 100: gaultheria100.url, 200: gaultheria200.url, 500: gaultheria500.url },
  heena: { 30: heena30.url, 60: heena60.url, 100: heena100.url, 200: heena200.url, 500: heena500.url },
  "lemon-grass": { 30: lemonGrass30.url, 60: lemonGrass60.url, 100: lemonGrass100.url, 200: lemonGrass200.url, 500: lemonGrass500.url },
  lavender: { 10: lavender10.url, 30: lavender30.url, 60: lavender60.url, 100: lavender100.url, 200: lavender200.url },
  peppermint: { 10: peppermint10.url, 30: peppermint30.url, 60: peppermint60.url, 100: peppermint100.url, 200: peppermint200.url },
  rosemary: { 10: rosemary10.url, 30: rosemary30.url },
  sandalwood: { 10: sandalwood10.url, 30: sandalwood30.url, 60: sandalwood60.url, 100: sandalwood100.url, 200: sandalwood200.url },
  "tea-tree": { 10: teaTree10.url, 30: teaTree30.url, 60: teaTree60.url, 100: teaTree100.url, 200: teaTree200.url },
} satisfies Record<string, Partial<Record<number, string>>>;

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
    uses: [
      "Traditional pain relief for headache, body pain and rheumatism",
      "Comfort during seasonal cold, flu, mild fever, throat discomfort, dengue recovery, chest congestion and asthma",
      "Keeping insects away from living areas and deepening mehandi (henna) colour",
    ],
    howTo: "Apply on the area of pain, neck, chest and back before sleep, add a few drops to warm bath water or boiling water for steam inhalation, spray diluted in living spaces, or mix a few drops into mehandi.",
    applications: [
      "Apply on the area of pain, neck, chest and back before retiring for sleep at night (dilute with a carrier oil on sensitive skin).",
      "Add a few drops to warm water and bathe to relieve body pain and tiredness.",
      "Add a few drops to boiling water and inhale the steam to ease cold and chest congestion.",
      "Add a few drops to water and spray with a water pump in living areas to keep insects away.",
      "Add a few drops to mehandi (henna) paste for a darker colour.",
    ],
    whereToUse: "External & aromatic use only: neck, chest, back, painful areas (diluted on sensitive skin), warm bath water, boiling water for steam inhalation, living-area spray, or mehandi paste.",
    needs: ["cold", "joint"], sizes: sz(ES, [130, 220, 350, 680, 1500]), backdrop: eucalyptus, imageForm: "oil-bottle", variantImages: bottleImages.eucalyptus, comboEligible: true },
  { slug: "eucalyptus-double-distilled", name: "Eucalyptus Double Distilled Oil", badge: "Double Distilled", note: "Rectified further in a distillation fractionating unit — colourless, with a stronger aroma.", category: "essential", mood: "Fresh and Clearing",
    description: "Eucalyptus crude oil is put in a distillation fractionating unit and rectified further to get Eucalyptus Double Distilled Oil, which is colourless and has a stronger aroma. Due to wastage after this process, the cost of the oil is higher than regular Eucalyptus Oil.",
    uses: [
      "Traditional pain relief for headache, body pain and rheumatism",
      "Comfort during seasonal cold, flu, mild fever, throat discomfort, dengue recovery, chest congestion and asthma",
      "Keeping insects away from living areas and deepening mehandi (henna) colour",
    ],
    howTo: "Apply on the area of pain, neck, chest and back before sleep, add a few drops to warm bath water or boiling water for steam inhalation, spray diluted in living spaces, or mix a few drops into mehandi.",
    applications: [
      "Apply on the area of pain, neck, chest and back before retiring for sleep at night (dilute with a carrier oil on sensitive skin).",
      "Add a few drops to warm water and bathe to relieve body pain and tiredness.",
      "Add a few drops to boiling water and inhale the steam to ease cold and chest congestion.",
      "Add a few drops to water and spray with a water pump in living areas to keep insects away.",
      "Add a few drops to mehandi (henna) paste for a darker colour.",
    ],
    whereToUse: "External & aromatic use only: neck, chest, back, painful areas (diluted on sensitive skin), warm bath water, boiling water for steam inhalation, living-area spray, or mehandi paste.",
    needs: ["cold", "joint"], sizes: sz(ES, [150, 280, 450, 850, 2000]), backdrop: eucalyptus, imageForm: "oil-bottle", variantImages: bottleImages["eucalyptus-double-distilled"], comboEligible: true },
  { slug: "gaultheria", name: "Gaultheria", subtitle: "Wintergreen / Joint Pain Oil", category: "essential", mood: "Warm and Soothing",
    description: "Also known as Wintergreen Oil. Traditionally used in massage preparations for muscle and joint discomfort.",
    uses: [
      "Relieving joint and muscular pain",
      "Comforting arthritis, rheumatic pain and knee pain",
      "Soothing spondylitis and frozen shoulders",
    ],
    howTo: "Add 2 to 3 drops in a teaspoon of coconut oil and apply gently on the area of pain.",
    applications: [
      "Mix 2 to 3 drops of Gaultheria oil into 1 teaspoon of coconut oil and massage gently onto the area of pain.",
    ],
    whereToUse: "External use only (always diluted in coconut or carrier oil): knees, joints, neck, shoulders and sore muscles. Wash hands after applying.",
    needs: ["joint"], sizes: sz(ES, [120, 160, 250, 470, 1000]), backdrop: gaultheria, imageForm: "oil-bottle", variantImages: bottleImages.gaultheria, comboEligible: true },
  { slug: "lemon-grass", name: "Lemon Grass", subtitle: "Tea Oil", category: "essential", mood: "Bright and Uplifting",
    description: "A fresh, lemony and grassy aroma used in aromatherapy to freshen the air.",
    uses: [
      "Traditional support for easing gastric discomfort, acidity and tension",
      "Traditional wellness tonic and calming aroma",
      "Soothing localised body discomfort and freshening rooms",
    ],
    howTo: "Traditionally added as 2 drops while boiling tea with milk, sugar and tea powder, or applied diluted (2 to 5 drops) on a painful area twice daily, or diffused in rooms.",
    applications: [
      "Traditional tea method: add 2 drops while boiling tea along with sugar, milk and tea powder for gastric comfort (consult a qualified professional before internal use).",
      "Topical massage: apply 2 to 5 drops diluted in a carrier oil on the painful area twice daily to ease discomfort.",
      "Aromatherapy: add 4 to 6 drops to a diffuser with water to freshen rooms.",
    ],
    whereToUse: "Traditional boiled tea (2 drops, subject to safety guidance), diluted topical massage on sore areas, or room diffuser.",
    needs: ["home", "relax"], sizes: sz(ES, [140, 200, 350, 650, 1600]), backdrop: lemongrass, imageForm: "oil-bottle", variantImages: bottleImages["lemon-grass"], comboEligible: true },
  { slug: "citriodora", name: "Citriodora", subtitle: "Hair Oil", category: "essential", mood: "Clean and Revitalising",
    description: "Distilled from the lemon-scented gum tree and traditionally used in hair-care preparations.",
    uses: [
      "Promoting healthy hair growth and shine",
      "Helping prevent dandruff and reduce hair loss",
      "Strengthening hair roots for nourished hair",
    ],
    howTo: "Add 1 teaspoon of Citriodora oil to 100 ml of your regular hair nourishing oil and massage onto the scalp.",
    applications: [
      "Mix 1 teaspoon of Citriodora oil into 100 ml of your regular hair nourishing oil.",
      "Massage the blended oil gently into the scalp and hair roots.",
    ],
    whereToUse: "For external use only: scalp and hair, always blended into your regular hair oil (1 tsp per 100 ml).",
    needs: ["hair"], sizes: sz(ES, [140, 200, 350, 650, 1600]), backdrop: citriodora, imageForm: "oil-bottle", variantImages: bottleImages.citriodora, comboEligible: true },
  { slug: "almond", name: "Almond", subtitle: "Skin Care Oil", category: "essential", carrier: true, mood: "Soft and Nourishing",
    description: "A mild, nutty carrier oil for moisturising and everyday skin care.",
    uses: [
      "Helping clear pimples, scars, blackheads and fine lines",
      "Soothing and nourishing sun-exposed skin for a smooth, soft feel",
      "Reducing the appearance of dark circles under the eyes and acting as a gentle carrier oil",
    ],
    howTo: "Massage onto clean skin as a daily moisturising oil, or apply lightly below the eyes for dark circles.",
    applications: [
      "Massage gently onto clean face and body skin as a daily moisturising oil.",
      "Apply directly and lightly below the eyes (avoiding eye contact) to help soften dark circles.",
      "Use as a mild carrier base to dilute concentrated essential oils.",
    ],
    whereToUse: "For external use only: face, under-eye area (keep out of eyes), body skin, and as a carrier oil for essential oil blends.",
    needs: ["skin", "hair"], sizes: sz([60, 100, 200, 500], [160, 210, 400, 700]), backdrop: almond, imageForm: "oil-bottle", comboEligible: true },
  { slug: "java-citronella", name: "Java Citronella", subtitle: "Insect Repellent", category: "essential", mood: "Clear and Breezy",
    description: "A fresh, citrusy oil used as a natural insect repellent and room freshener.",
    uses: [
      "Natural insect repellent keeping mosquitoes, house flies and insects at bay",
      "Deodorizer that clears foul odours",
      "Air freshener for a clean, pleasant aroma",
    ],
    howTo: "Dab onto a cotton ball for toilets, living rooms and cars, or mix with water to spray in rooms, kitchens and A/C cabinets.",
    applications: [
      "Soak a cotton ball with a few drops and place it in toilets, living rooms, cars or any utility area for a fresh aroma.",
      "Mix with water and spray in rooms, kitchens and A/C cabinets to help keep mosquitoes and house flies away.",
    ],
    whereToUse: "For external & room use only: cotton balls in toilets, living rooms, cars and utility areas; diluted water spray for rooms, kitchens and A/C cabinets.",
    needs: ["insect", "home"], sizes: sz(ES, [140, 200, 350, 650, 1600]), backdrop: citronella, imageForm: "oil-bottle", variantImages: bottleImages["java-citronella"], comboEligible: true },
  { slug: "clove", name: "Clove", subtitle: "Teeth Cleaning Oil", category: "essential", mood: "Warm and Spicy",
    description: "Derived from dried clove flower buds, with a warm, spicy aroma. Traditionally used in dental care.",
    uses: [
      "Traditional relief from toothache",
      "Supporting cavity and gum care",
      "Freshening bad breath and lifting surface tooth stains",
    ],
    howTo: "Place a few drops on a cotton ball against the affected tooth area, or mix a tiny drop into toothpaste while brushing. Do not swallow.",
    applications: [
      "Put a few drops of Clove oil on a cotton ball and hold gently against the affected area of the tooth (do not swallow).",
      "Mix a tiny amount with your regular toothpaste while brushing to support teeth and gums and help lift surface stains.",
    ],
    whereToUse: "Localised dental use only: affected tooth via cotton ball or mixed lightly with toothpaste. Do not swallow; consult a dentist for persistent pain.",
    needs: ["dental"], sizes: sz(ES, [140, 200, 350, 670, 1600]), backdrop: clove, imageForm: "oil-bottle", variantImages: bottleImages.clove, comboEligible: true },
  { slug: "heena", name: "Migraine Relief Oil", subtitle: "Heena", category: "essential", mood: "Cool and Calming",
    description: "A cooling blend of menthol, camphor, eucalyptus and peppermint, traditionally applied for a soothing feel during headaches.",
    uses: [
      "Soothing one-sided headaches and migraine discomfort",
      "Easing sinus pressure and chest congestion",
    ],
    howTo: "Apply 1 drop on the side of the head for one-sided headache, or add 1 drop to hot water and inhale for chest congestion.",
    applications: [
      "Apply 1 drop gently on the side of the head (temples) for one-sided headache, keeping well away from the eyes.",
      "Add 1 drop to hot water and inhale the steam to ease sinus and chest congestion.",
    ],
    whereToUse: "External & aromatic use only: temples / side of the head (strictly away from eyes) and hot water steam inhalation.",
    needs: ["cold", "relax"], sizes: sz(ES, [140, 200, 350, 670, 1600]), backdrop: heena, imageForm: "oil-bottle", variantImages: bottleImages.heena, comboEligible: true },
  { slug: "olive", name: "Olive", subtitle: "Massage Oil", category: "essential", carrier: true, mood: "Smooth and Comforting",
    description: "A mild, fruity carrier oil for massage and moisturising.",
    uses: [
      "Nourishing skin to help prevent dryness",
      "Gentle full-body massage and daily moisturising",
      "Mild carrier oil for diluting essential oils",
    ],
    howTo: "Massage onto the skin as a moisturising oil; warm slightly for a soothing body massage.",
    applications: [
      "Massage gently onto clean skin as a daily moisturising oil to prevent dryness.",
      "Warm slightly between your palms for body massage or use as a carrier base for essential oils.",
    ],
    whereToUse: "External use only: dry skin areas, full-body massage, and as a carrier base for essential oils.",
    needs: ["skin", "joint"], sizes: sz([60, 100, 200, 500], [160, 210, 400, 700]), backdrop: olive, imageForm: "oil-bottle", comboEligible: true },
  { slug: "camphor", name: "Camphor", subtitle: "Kapoor Ka Tel", category: "essential", mood: "Crisp and Cooling",
    description: "Derived from camphor wood, with a strong, crisp aroma.",
    uses: [
      "External comfort for cough, cold and headache",
      "Steam inhalation to help clear seasonal congestion",
    ],
    howTo: "Apply a few drops (diluted in a carrier oil) on the affected area, or add a few drops to warm water and inhale for cold relief.",
    applications: [
      "Apply a few drops diluted in a carrier oil gently onto the affected area (chest, back or forehead, away from eyes).",
      "Add a few drops to warm water and inhale the steam to ease cold and nasal congestion.",
    ],
    whereToUse: "External & aromatic use only: diluted on chest, back or forehead (away from eyes), and warm water for steam inhalation.",
    needs: ["cold", "joint"], sizes: sz([30, 60, 100, 200, 500], [100, 160, 210, 400, 700]), backdrop: camphor, imageForm: "oil-bottle", variantImages: bottleImages.camphor, comboEligible: true },
  { slug: "tea-tree", name: "Tea Tree", category: "aroma", mood: "Fresh and Purifying",
    description: "A fresh, herbal and woody aroma oil with purifying and soothing properties.",
    uses: [
      "Soothing skin irritations, redness and minor surface wounds",
      "Calming sunburns, skin sores and insect bites",
      "Purifying aromatherapy and skin-care blends",
    ],
    howTo: "Always patch test on a small area of skin first, then dilute 1–2 drops in a carrier oil for skin care or add to a diffuser.",
    applications: [
      "Always perform a small skin patch test first to rule out topical sensitivity.",
      "Dilute 1 to 2 drops in a carrier oil and dab gently on irritated skin, sunburns, sores or insect bites.",
      "Add a few drops to a water diffuser for fresh, purifying aromatherapy.",
    ],
    whereToUse: "External & aromatic use only: targeted skin spots, sunburns or insect bites (diluted, after a patch test) or room diffuser.",
    needs: ["skin", "home"], sizes: sz(AR, [170, 480, 900, 1500, 2800]), backdrop: teatree, imageForm: "oil-bottle", variantImages: bottleImages["tea-tree"], comboEligible: true },
  { slug: "peppermint", name: "Peppermint", category: "aroma", mood: "Cool and Energising",
    description: "From a hybrid mint, with a cooling, fresh character.",
    uses: [
      "Natural cooling comfort for aches and tight muscles",
      "Refreshing cooling feel when applied (diluted) on the forehead",
      "Relaxing and easing muscle tension when paired with Lavender oil",
    ],
    howTo: "Apply 2–3 drops (diluted) to the area of concern up to three times daily, add 5 drops to a warm bath, or blend with Lavender oil.",
    applications: [
      "Apply 2 to 3 drops diluted in a carrier oil to the area of concern up to three times daily (keep away from eyes).",
      "Add 5 drops to a warm water bath for a refreshing, cooling soak.",
      "Combine with Lavender oil in a carrier oil to help relax the body and ease muscle tension.",
    ],
    whereToUse: "External & aromatic use only: forehead/temples (well away from eyes), sore muscles (diluted), warm bath water, or room diffuser.",
    needs: ["cold", "relax", "home"], sizes: sz(AR, [170, 480, 900, 1500, 2800]), backdrop: peppermint, imageForm: "oil-bottle", variantImages: bottleImages.peppermint, comboEligible: true },
  { slug: "sandalwood", name: "Sandalwood", category: "aroma", mood: "Calm and Grounding",
    description: "Steam-distilled from sandalwood chips and used in perfumery and cosmetics.",
    uses: [
      "Cooling, soothing and anti-inflammatory comfort for skin and senses",
      "Supporting memory, concentration and mental clarity",
      "Keeping the mind cool, relaxed and calm during stress and anxiety",
      "Traditional perfumery and cosmetic blends",
    ],
    howTo: "Diffuse to calm the mind and support focus, or dilute in a carrier oil for soothing skin care and perfumery.",
    applications: [
      "Add a few drops to a diffuser during work, study or evening rest to support focus and ease undue stress.",
      "Dilute in a carrier oil and apply gently on skin for a cooling, soothing effect on minor skin irritation or insect bites.",
      "Dab diluted oil on pulse points as a traditional woody fragrance.",
    ],
    whereToUse: "External & aromatic use only: room diffuser, pulse points, and diluted skin massage or cosmetic blends.",
    needs: ["relax", "skin", "home"], sizes: sz(AR, [170, 480, 900, 1500, 2800]), backdrop: sandalwood, imageForm: "oil-bottle", variantImages: bottleImages.sandalwood, comboEligible: true },
  { slug: "rosemary", name: "Rosemary", category: "aroma", mood: "Focused and Awakening",
    description: "Derived from the flowering tops, with a stimulating herbal and woody aroma.",
    uses: [
      "Calming, clarifying aroma traditionally used to support memory and alertness",
      "Hair thickening and scalp nourishment",
      "Soothing sore muscles and painful joints",
    ],
    howTo: "Mix 3 drops with ½ tsp coconut oil for the upper neck or diffuse daily, massage 5 drops diluted into the scalp for hair care, or blend with Peppermint and coconut oil for sore muscles.",
    applications: [
      "Memory & alertness: mix 3 drops of Rosemary oil with ½ teaspoon of coconut oil and rub on the upper neck, or diffuse daily.",
      "Hair care: dilute 5 drops of Rosemary oil in your hair oil and massage gently into the scalp.",
      "Muscle & joint comfort: mix 2 drops of Rosemary oil, 2 drops of Peppermint oil and 1 teaspoon of coconut oil and rub onto sore muscles and painful joints.",
    ],
    whereToUse: "External & aromatic use only: upper neck, scalp & hair, sore muscles & joints (diluted in coconut or carrier oil), or room diffuser.",
    needs: ["hair"], sizes: sz(AR, [170, 480, 900, 1500, 2800]), backdrop: rosemary, imageForm: "oil-bottle", variantImages: bottleImages.rosemary, comboEligible: true },
  { slug: "lavender", name: "Lavender", category: "aroma", mood: "Peaceful and Restful",
    description: "Steam-distilled from flower spikes and used in perfume and aromatherapy.",
    uses: [
      "Natural insect repellent to ward off flying insects and flies in bedrooms",
      "Soothing comfort for minor burns, cuts, bruises, insect bites and stings",
      "Calming sore muscles, easing tension and promoting restful sleep",
    ],
    howTo: "Sprinkle on mattress corners or place on cotton balls in rooms to repel insects, dilute for minor skin irritations or sore muscles, or diffuse before sleep.",
    applications: [
      "Insect repellent: sprinkle a drop or two on mattress corners to ward off insects in the bedroom, or dip a cotton ball and place at the sides of a room.",
      "Skin & bites: dilute a few drops in a carrier oil and apply gently around minor burns, cuts, bruises, insect bites or stings to soothe discomfort.",
      "Muscle & sleep care: massage diluted oil into sore muscles to calm tension, or diffuse in the evening.",
    ],
    whereToUse: "External & aromatic use only: mattress corners, room cotton balls, sore muscles, minor skin spots/bites (diluted), or evening diffuser.",
    needs: ["relax", "skin", "home"], sizes: sz(AR, [150, 420, 800, 1300, 2400]), backdrop: lavender, imageForm: "oil-bottle", variantImages: bottleImages.lavender, comboEligible: true },
  { slug: "rose-water", name: "Natural Rose Water", subtitle: "120 ml", category: "wellness", mood: "Fresh and Hydrating",
    description: "A refreshing rose water for a soothing feel on skin, a gentle fragrance, and everyday skin and hair care.",
    uses: ["Refreshing the face and neck", "Everyday skin cleansing and hydration", "Natural skin and hair conditioning"],
    howTo: "Spray onto a clean face and neck. Allow it to absorb or gently pat dry. Use morning and night.",
    applications: [
      "Spray gently onto a clean face and neck morning and night.",
      "Allow to absorb naturally or pat dry with a soft cloth.",
    ],
    whereToUse: "External use only: face, neck, skin and hair.",
    needs: ["skin"], sizes: [{ label: "120 ml", ml: 120, price: 200 }], backdrop: roseWaterArtwork.url,
    image: roseWaterArtwork.url, imagePresentation: "full-artwork", howToImage: roseWaterHowTo.url },
];

// Spray pens — all 10 ml. Prices, sizes and owner-supplied images remain unchanged.
export const SPRAY_PEN_FEATURES = [
  { id: "refill", label: "Easy to refill and reuse" },
  { id: "carry", label: "Easy to carry" },
  { id: "portable", label: "Portable spray format" },
  { id: "powerful", label: "Powerful oil spray" },
  { id: "pure", label: "Pure essential and aroma oils" },
  { id: "quality", label: "Quality & certificates", detail: "Ask Neeraj for the available quality documentation. No specific certification is claimed here." },
  { id: "gift", label: "Perfect gift set" },
  { id: "multi", label: "Multi-purpose use" },
  { id: "mobile", label: "Mobile-holder spray" },
  { id: "odour", label: "Organic odour spray" },
] as const;

export const SPRAY_PEN_SAFETY = [
  "Inflammable: keep away from heat, sparks, open flames and smoking.",
  "Keep away from children.",
  "Do not swallow. Use only externally or aromatically as directed for the individual pen.",
  "Do not spray into the eyes, nose or mouth. Cover the eyes fully before any forehead application.",
  "For direct skin application, patch test first and stop use if irritation occurs.",
  "Traditional wellness information only; not a treatment, cure or substitute for professional medical care.",
];

export const SPRAY_PEN_MODE_LABELS = {
  aromatic: "Aromatic surroundings only",
  direct: "Direct application — follow the specific steps",
  "label-directed": "Label-directed use — no direct spray method supplied",
} as const;

export const safetyForProduct = (p: Product) => p.category === "pens" ? SPRAY_PEN_SAFETY : SAFETY;

type SprayPenContent = {
  description: string;
  uses: string[];
  applications: string[];
  whereToUse: string;
  sprayPenMode: NonNullable<Product["sprayPenMode"]>;
};

const aromaticApplication = [
  "Use for aromatic surroundings only: spray into the air or onto a handkerchief. Do not spray directly onto skin, face or body.",
];

const sprayPenContent: Record<string, SprayPenContent> = {
  eucalyptus: {
    description: "A portable 10 ml Eucalyptus oil spray pen with a fresh, clearing aroma for surroundings and traditional seasonal comfort.",
    uses: [
      "Aromatic surroundings",
      "Traditional comfort during headaches, colds and body pain",
      "Traditional comfort for rheumatism-related discomfort",
      "Traditional comfort during mild fever and throat pain",
      "Traditional comfort for chest congestion",
      "Sanitising surroundings",
    ],
    applications: aromaticApplication,
    whereToUse: "Aromatic surroundings only: room air or a handkerchief. The poster supplies no direct skin or body spray instructions for this pen.",
    sprayPenMode: "aromatic",
    // Verification hold: the poster's dengue mention is excluded pending owner and qualified medical verification.
  },
  gaultheria: {
    description: "A portable 10 ml Gaultheria oil spray pen for traditional massage care of joints, muscles and specific areas of discomfort.",
    uses: [
      "Traditional comfort for joint pain",
      "Traditional comfort for muscular pain",
      "Traditional comfort for arthritis, rheumatic pain and knee pain",
      "Traditional comfort for spondylosis-related discomfort",
      "Traditional comfort for frozen shoulders",
    ],
    applications: [
      "Apply a carrier oil to the affected area first, and then spray.",
      "Massage gently.",
      "Keep the affected area warm with clothing or a blanket, away from flames and heat sources.",
    ],
    whereToUse: "Direct external application on the affected area only after applying carrier oil. Keep away from the eyes and face.",
    sprayPenMode: "direct",
  },
  "lemon-grass": {
    description: "A portable 10 ml Lemon Grass oil spray pen with a bright, lemony aroma for refreshing surroundings and traditional relaxation.",
    uses: [
      "Aromatic surroundings",
      "Traditional relaxation during stress",
      "Traditional wellness support during anxiety or depression",
      "Traditional comfort for joint pain",
    ],
    applications: aromaticApplication,
    whereToUse: "Aromatic surroundings only: room air or a handkerchief. Do not spray onto joints, skin or the body.",
    sprayPenMode: "aromatic",
  },
  camphor: {
    description: "A portable 10 ml Camphor oil spray pen with a crisp aroma for traditional cold-season comfort and evening relaxation.",
    uses: [
      "Aromatic surroundings",
      "Traditional comfort for chest congestion",
      "Traditional comfort during colds and body pain",
      "Traditional sleep-related relaxation",
      "Traditional comfort during headaches",
    ],
    applications: aromaticApplication,
    whereToUse: "Aromatic surroundings only: room air or a handkerchief. Do not spray onto the chest, skin or body.",
    sprayPenMode: "aromatic",
  },
  "java-citronella": {
    description: "A portable 10 ml Citronella oil spray pen for a fresh-smelling space and traditional insect-repellent use.",
    uses: [
      "Aromatic surroundings",
      "Traditional insect-repellent use",
      "Deodorising",
      "Air freshening",
      "Helping eliminate unpleasant odours",
    ],
    applications: aromaticApplication,
    whereToUse: "Aromatic surroundings only: room air or a handkerchief. Do not spray directly onto people, skin or the body.",
    sprayPenMode: "aromatic",
  },
  heena: {
    description: "A portable 10 ml Heena oil spray pen for traditional use during one-sided headaches and sinus-related discomfort.",
    uses: [
      "Traditional comfort for one-sided headaches",
      "Traditional comfort for sinus-related discomfort",
      "Traditional comfort for migraine-related discomfort",
    ],
    applications: ["Cover your eyes completely before spraying onto your forehead."],
    whereToUse: "Direct external use on the forehead only after covering the eyes. Do not spray near uncovered eyes or elsewhere on the body.",
    sprayPenMode: "direct",
  },
  "tea-tree": {
    description: "A portable 10 ml Tea Tree oil spray pen presented for traditional skin-related care in a convenient spray format.",
    uses: [
      "Traditional soothing care for skin irritation",
      "Traditional skin-related care",
      "Traditional care for the appearance of acne scars",
      "Traditional soothing care after insect bites",
      "Traditional skin care around minor wounds",
    ],
    applications: [
      "Use only as directed on the product label. The supplied poster lists skin-care uses but gives no direct spray application method; do not spray onto skin or wounds until directions are confirmed.",
    ],
    whereToUse: "Label-directed use only. No direct skin, wound or body spray instructions were supplied for this pen.",
    sprayPenMode: "label-directed",
  },
  rosemary: {
    description: "A portable 10 ml Rosemary oil spray pen with a herbal aroma for traditional alertness, calm and memory-related wellness.",
    uses: [
      "Aromatic surroundings",
      "Traditional support for alertness",
      "Traditional calming use",
      "Traditional memory-related wellness",
      "Traditional hair-growth wellness",
    ],
    applications: aromaticApplication,
    whereToUse: "Aromatic surroundings only: room air or a handkerchief. Do not spray onto the scalp, hair, skin or body.",
    sprayPenMode: "aromatic",
  },
  peppermint: {
    description: "A portable 10 ml Peppermint oil spray pen with a cooling aroma for traditional comfort and muscle relaxation.",
    uses: [
      "Aromatic surroundings",
      "Traditional natural pain-relief use",
      "Traditional muscle relaxation",
      "Cooling effect",
    ],
    applications: ["Cover your eyes completely before spraying onto your forehead."],
    whereToUse: "Direct external use on the forehead only after covering the eyes. Do not spray near uncovered eyes or elsewhere on the body.",
    sprayPenMode: "direct",
  },
  lavender: {
    description: "A portable 10 ml Lavender oil spray pen with a gentle aroma for traditional relaxation, rest and insect-repellent use.",
    uses: [
      "Aromatic surroundings",
      "Traditional insect-repellent use",
      "Traditional relaxation",
      "Traditional sleep-related relaxation",
      "Traditional wellness support during stress and anxiety",
    ],
    applications: aromaticApplication,
    whereToUse: "Aromatic surroundings only: room air or a handkerchief. Do not spray directly onto skin or the body.",
    sprayPenMode: "aromatic",
  },
};

const penOils: [string, string, number, string][] = [
  ["Camphor", "camphor", 80, img_camphor_pen], ["Citriodora", "citriodora", 110, img_citriodora_pen], ["Citronella", "java-citronella", 110, img_citronella_pen],
  ["Eucalyptus", "eucalyptus", 80, img_eucalyptus_pen], ["Gaultheria", "gaultheria", 80, img_gaultheria_pen], ["Henna", "heena", 110, img_henna_pen],
  ["Lavender", "lavender", 170, img_lavender_pen], ["Lemon Grass", "lemon-grass", 110, img_lemongrass_pen], ["Peppermint", "peppermint", 170, img_peppermint_pen],
  ["Rosemary", "rosemary", 170, img_rosemary_pen], ["Tea Tree", "tea-tree", 170, img_teatree_pen],
];
for (const [n, oil, price, image] of penOils) {
  const base = PRODUCTS.find((p) => p.slug === oil)!;
  const content = sprayPenContent[oil] ?? {
    description: `A pocket-size 10 ml ${n} oil spray pen in a portable, easy-to-carry format.`,
    uses: base.uses,
    applications: ["Use only as directed on the product label. No direct skin, scalp, face or body spray instructions were supplied for this pen."],
    whereToUse: "Label-directed use only. Do not spray onto skin, scalp, face or body unless specific product directions confirm it.",
    sprayPenMode: "label-directed" as const,
  };
  PRODUCTS.push({ slug: `${oil}-spray-pen`, name: `${n} Spray Pen`, subtitle: "10 ml", category: "pens", oilSlug: oil, mood: base.mood,
    description: content.description, uses: content.uses, howTo: content.applications.join(" "), applications: content.applications,
    whereToUse: content.whereToUse, sprayPenMode: content.sprayPenMode,
    needs: base.needs, sizes: [{ label: "10 ml", ml: 10, price }], backdrop: base.backdrop, image, imageForm: "spray-pen" });
}
// Eucalyptus roll-on: single ₹80, or the 5-piece offer at ₹350 (regular ₹400).
export const ROLLON_UNIT = 80;
export const ROLLON_PACK = { qty: 5, price: 350 };
PRODUCTS.push(
  { slug: "eucalyptus-oil-roll-on", name: "Eucalyptus Oil Roll-On", subtitle: "10 ml", category: "accessories", oilSlug: "eucalyptus", mood: "Fresh and Clearing",
    description: "Eucalyptus oil in a handy 10 ml roll-on for easy application on the go.", uses: ["Rolling a little on the temples or chest", "Carrying in a bag for travel"], howTo: "Roll gently on the skin, keeping away from the eyes. Close the cap after use.",
    applications: ["Roll lightly across the temples, forehead, neck or chest as needed, avoiding the eye area.", "Close the cap firmly after use."],
    whereToUse: "External use only: temples, forehead, neck and chest (keep away from eyes).",
    needs: ["cold"], sizes: [{ label: "Single (10 ml)", ml: 10, price: ROLLON_UNIT }, { label: `Pack of ${ROLLON_PACK.qty} (10 ml each)`, ml: 10 * ROLLON_PACK.qty, price: ROLLON_PACK.price, compareAt: ROLLON_UNIT * ROLLON_PACK.qty }],
    backdrop: eucalyptus, image: img_eucalyptus_roll_on, imageForm: "roll-on" },
  { slug: "eucalyptus-oil-dropper", name: "Eucalyptus Oil Dropper", subtitle: "10 ml", category: "accessories", oilSlug: "eucalyptus", description: "Eucalyptus oil in a convenient 10 ml dropper bottle.", uses: ["Measured drop-by-drop Eucalyptus oil application", "Steam inhalation and bath drops"], howTo: "Dispense drop by drop into steam water, bath water or carrier oil.", applications: ["Use the dropper to add 2–3 drops into boiling water for steam inhalation, warm bath water, or a carrier oil for massage."], whereToUse: "External & aromatic use only: hot water steam, warm bath, or diluted massage.", needs: ["cold"], sizes: [{ label: "10 ml", ml: 10, price: 80 }], backdrop: eucalyptus, image: img_eucalyptus_dropper, imageForm: "dropper" },
  { slug: "gaultheria-oil-dropper", name: "Gaultheria Oil Dropper", subtitle: "10 ml", category: "accessories", oilSlug: "gaultheria", description: "Gaultheria oil in a convenient 10 ml dropper bottle.", uses: ["Measured drop-by-drop Gaultheria oil blending for joint and muscle massage"], howTo: "Dispense 2 to 3 drops into a teaspoon of coconut oil and apply on the area of pain.", applications: ["Use the dropper to mix 2–3 drops into 1 teaspoon of coconut oil and apply gently onto painful joints or muscles."], whereToUse: "External use only (always diluted in coconut or carrier oil): knees, joints, shoulders and sore muscles.", needs: ["joint"], sizes: [{ label: "10 ml", ml: 10, price: 80 }], backdrop: gaultheria, image: img_gaultheria_dropper, imageForm: "dropper" },
  { slug: "essential-oil-diffuser", name: "Essential Oil Diffuser", category: "accessories", description: "A ceramic diffuser to fill your room with the fragrance of your favourite oil.", uses: ["Home fragrance", "Aromatherapy"], howTo: "Add water and a few drops of oil as directed on the diffuser.", applications: ["Fill the top dish with clean water, add 4–6 drops of your chosen essential or aroma oil, and place on a heat-safe surface."], whereToUse: "Indoor well-ventilated rooms on a flat, heat-safe surface away from children and curtains.", needs: ["home", "relax"], sizes: [{ label: "Diffuser", ml: 0, price: 150 }], backdrop: lavender, image: img_diffuser, imageForm: "diffuser" },
);

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const bottleImageForSize = (p: Product, sizeMl?: number) => {
  const ml = sizeMl ?? p.sizes[0]?.ml;
  return (ml == null ? undefined : p.variantImages?.[ml]) ?? p.image;
};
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

// Instagram gallery — replace these 6 images anytime with your latest Instagram post photos.
export const INSTAGRAM_POSTS: { image: string; alt: string }[] = [
  { image: eucalyptus, alt: "Pure Eucalyptus essential oil from Coonoor" },
  { image: lavender, alt: "Calming Lavender aroma oil" },
  { image: lemongrass, alt: "Fresh Lemon Grass essential oil" },
  { image: sandalwood, alt: "Traditional Sandalwood aroma oil" },
  { image: rosemary, alt: "Steam-distilled Rosemary oil" },
  { image: almond, alt: "Nourishing Almond carrier oil" },
];
