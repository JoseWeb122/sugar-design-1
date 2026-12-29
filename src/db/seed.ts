import { sql } from "drizzle-orm";
import { db } from "@/db";
import {
  collections,
  discountCodes,
  productColors,
  productImages,
  products,
  productVariants,
} from "@/db/schema";

/** Pexels CDN helper — all photography is licensed for commercial use. */
const px = (id: number, w = 1000, h = 1250) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=${w}&h=${h}&fit=crop`;

const BABY_SIZES = ["0-3M", "3-6M", "6-12M", "12-18M", "18-24M"];
const KIDS_SIZES = ["2T", "3T", "4T", "5/6", "7/8"];
const ADULT_SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];

export const SIZE_SETS: Record<string, string[]> = {
  baby: BABY_SIZES,
  kids: KIDS_SIZES,
  adult: ADULT_SIZES,
  family: [...KIDS_SIZES, ...ADULT_SIZES],
};

const C = {
  cream: { name: "Vintage Cream", hex: "#F2EADB" },
  ivory: { name: "Warm Ivory", hex: "#FAF4E8" },
  chocolate: { name: "Chocolate Brown", hex: "#4B2C20" },
  rose: { name: "Dusty Rose", hex: "#B97F79" },
  blush: { name: "Soft Blush", hex: "#D9AAA3" },
  sage: { name: "Muted Sage", hex: "#85846D" },
  taupe: { name: "Warm Taupe", hex: "#B6A48E" },
  gingham: { name: "Gingham Beige", hex: "#D8C9B5" },
};

type SeedColor = { name: string; hex: string; image: string };
type SeedProduct = {
  slug: string;
  name: string;
  collectionSlug: string;
  sizeType: "baby" | "kids" | "adult" | "family";
  priceCents: number;
  compareAtCents?: number;
  badge?: string;
  shortDescription: string;
  description: string;
  material: string;
  care: string;
  occasion: string;
  processingTime?: string;
  personalization?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  colors: SeedColor[];
  gallery: { url: string; color?: string; alt?: string }[];
};

const TEE_MATERIAL =
  "Buttery-soft 100% combed ring-spun cotton, garment-dyed for a lived-in vintage feel. Water-based inks, printed in-house in small batches.";
const TEE_CARE =
  "Machine wash cold, inside out, with like colors. Tumble dry low or hang to dry. Do not iron directly on the print.";
const BABY_MATERIAL =
  "GOTS-certified organic cotton interlock, breathable and gentle on newborn skin. Nickel-free snaps and flat seams.";
const BABY_CARE =
  "Machine wash cold on a gentle cycle. Tumble dry low. Avoid fabric softeners to keep the cotton soft and absorbent.";

export const SEED_COLLECTIONS = [
  {
    slug: "baby-toddler",
    name: "Baby & Toddler",
    tagline: "For the smallest sweethearts",
    description:
      "Organic cottons, nickel-free snaps and the softest prints — made for first smiles, first steps and every nap in between.",
    image: px(28259746, 1200, 1500),
    sortOrder: 1,
  },
  {
    slug: "girls",
    name: "Girls",
    tagline: "Bows, ruffles & everyday twirl",
    description:
      "Playful silhouettes with a vintage soul. Twirl dresses, ruffled tees and gingham pinafores she will want to wear on repeat.",
    image: px(37843449, 1200, 1500),
    sortOrder: 2,
  },
  {
    slug: "boys",
    name: "Boys",
    tagline: "Playground-ready classics",
    description:
      "Tough enough for the yard, sweet enough for the photos. Graphic tees and henleys in earthy, easy-to-love tones.",
    image: px(11307006, 1200, 1500),
    sortOrder: 3,
  },
  {
    slug: "adult-shirts",
    name: "Adult Shirts",
    tagline: "Graphic tees made for grown-ups",
    description:
      "The same soft cotton as the little sizes, cut for you. Relaxed unisex tees with hand-lettered designs you will actually reach for.",
    image: "/images/product-tee-cream.jpg",
    sortOrder: 4,
  },
  {
    slug: "matching-family",
    name: "Matching Family Shirts",
    tagline: "Coordinated looks for the whole crew",
    description:
      "One design, every size — from newborn to 3XL. Perfect for family photos, holidays and the memories you will frame.",
    image: "/images/family-matching.jpg",
    sortOrder: 5,
  },
  {
    slug: "seasonal",
    name: "Seasonal & Holiday",
    tagline: "Limited-edition styles for every season",
    description:
      "Small-batch collections that come and go with the seasons. Fall harvest, Christmas morning and Easter bows.",
    image: "/images/seasonal-flatlay.jpg",
    sortOrder: 6,
  },
];

export const SEED_PRODUCTS: SeedProduct[] = [
  {
    slug: "little-bow-organic-bodysuit",
    name: "Little Bow Organic Bodysuit",
    collectionSlug: "baby-toddler",
    sizeType: "baby",
    priceCents: 2600,
    compareAtCents: 3200,
    badge: "New",
    shortDescription: "A hand-illustrated bow bodysuit in organic cotton, made for first photos.",
    description:
      "Our signature dusty rose bow, hand-drawn and screen printed onto the softest organic cotton bodysuit we could find. Envelope shoulders make changing easy, and the flat seams feel like nothing at all against newborn skin.",
    material: BABY_MATERIAL,
    care: BABY_CARE,
    occasion: "Everyday",
    personalization: true,
    isNew: true,
    colors: [
      { ...C.rose, image: "/images/product-bodysuit.jpg" },
      { ...C.cream, image: px(16681603) },
      { ...C.sage, image: px(28259755) },
    ],
    gallery: [
      { url: px(32452348), color: "Dusty Rose", alt: "Little bow bodysuit flat lay with knit accessories" },
      { url: px(4858394), color: "Vintage Cream", alt: "Cream bodysuit styled with tulips" },
      { url: px(32890761), color: "Muted Sage", alt: "Baby wearing a soft knit sage outfit" },
      { url: px(28259754), alt: "Neutral bodysuits hanging on a wooden rack" },
    ],
  },
  {
    slug: "sweet-and-wild-baby-tee",
    name: "Sweet & Wild Baby Tee",
    collectionSlug: "baby-toddler",
    sizeType: "baby",
    priceCents: 2400,
    shortDescription: "The softest everyday tee with our hand-lettered Sweet & Wild print.",
    description:
      "A tiny tee with a whole lot of personality. Garment-dyed for a vintage wash and finished with our dusty rose script print across the chest. Layer it under overalls or wear it alone all summer long.",
    material: TEE_MATERIAL,
    care: TEE_CARE,
    occasion: "Everyday",
    isNew: true,
    isBestSeller: true,
    colors: [
      { ...C.cream, image: px(32452348) },
      { ...C.chocolate, image: px(28259754) },
      { ...C.rose, image: px(12198194) },
    ],
    gallery: [
      { url: px(4858394), color: "Vintage Cream", alt: "Cream baby tee layout with dried florals" },
      { url: px(29015885), color: "Chocolate Brown", alt: "Tiny brown outfit hanging outdoors" },
      { url: px(34121886), color: "Dusty Rose", alt: "Soft rose baby basics" },
    ],
  },
  {
    slug: "cotton-cloud-romper",
    name: "Cotton Cloud Knit Romper",
    collectionSlug: "baby-toddler",
    sizeType: "baby",
    priceCents: 3400,
    compareAtCents: 4400,
    badge: "Sale",
    shortDescription: "A chunky knit romper for cooler mornings and the sweetest nap photos.",
    description:
      "Knit from long-staple cotton with a gentle stretch, this romper has a coconut-button placket and roomy legs for wriggly little ones. It is the piece grandparents always comment on.",
    material: "90% organic cotton, 10% recycled polyester knit with coconut shell buttons.",
    care: "Hand wash cold or machine wash on delicate in a laundry bag. Lay flat to dry.",
    occasion: "Baby Shower",
    colors: [
      { ...C.ivory, image: px(18649614) },
      { ...C.blush, image: px(37621762) },
      { ...C.taupe, image: px(16681603) },
    ],
    gallery: [
      { url: px(36276517), alt: "Soft baby knits hanging in a nursery" },
      { url: px(5881236), alt: "Handmade knit baby accessories" },
      { url: px(28259746), alt: "Baby clothes on wooden hangers" },
    ],
  },
  {
    slug: "hello-sunshine-muslin-set",
    name: "Hello Sunshine Muslin Set",
    collectionSlug: "baby-toddler",
    sizeType: "baby",
    priceCents: 4200,
    shortDescription: "A breathable muslin top and bloomer set for warm, sunny days.",
    description:
      "Double-gauze muslin that gets softer with every wash. The set includes a relaxed top and matching bloomers, so it works as a coming-home outfit or a beach-day uniform.",
    material: "Double-gauze 100% organic cotton muslin.",
    care: BABY_CARE,
    occasion: "Everyday",
    isBestSeller: true,
    colors: [
      { ...C.cream, image: px(28259746) },
      { ...C.sage, image: px(28259753) },
      { ...C.taupe, image: px(28259750) },
    ],
    gallery: [
      { url: px(4858394), alt: "Neutral muslin set styled with flowers" },
      { url: px(5881236), alt: "Knit accessories in warm neutrals" },
      { url: px(36276517), alt: "Baby clothes hanging in a sunny nursery" },
    ],
  },
  {
    slug: "dusty-rose-twirl-dress",
    name: "Dusty Rose Twirl Dress",
    collectionSlug: "girls",
    sizeType: "kids",
    priceCents: 5400,
    compareAtCents: 6400,
    badge: "Best Seller",
    shortDescription: "A full-skirted cotton dress with a cream ribbon bow at the waist.",
    description:
      "Designed for spinning. A fitted bodice, gathered full skirt and a removable cream satin bow — plus hidden pockets, because every twirl dress needs them. Made in our signature dusty rose.",
    material: "100% cotton poplin with a soft cotton lining and satin ribbon sash.",
    care: "Machine wash cold on delicate. Tumble dry low. Warm iron if needed.",
    occasion: "Family Photos",
    isBestSeller: true,
    colors: [
      { ...C.rose, image: "/images/product-girls-dress.jpg" },
      { ...C.blush, image: px(29107059) },
      { ...C.cream, image: px(15648209) },
    ],
    gallery: [
      { url: px(37843449), color: "Dusty Rose", alt: "Toddler in a floral dress with a hair bow" },
      { url: px(29169257), color: "Soft Blush", alt: "Little girl smiling in a blush dress" },
      { url: px(1787039), color: "Vintage Cream", alt: "Smiling girl in a cream dress" },
    ],
  },
  {
    slug: "sweet-as-sugar-girls-tee",
    name: "Sweet As Sugar Girls Tee",
    collectionSlug: "girls",
    sizeType: "kids",
    priceCents: 2800,
    shortDescription: "Hand-lettered script tee with a tiny heart on the sleeve.",
    description:
      "Our best-loved script, printed in dusty rose on a relaxed girls tee. Soft, slightly cropped and easy to pair with leggings, skirts or denim shorts.",
    material: TEE_MATERIAL,
    care: TEE_CARE,
    occasion: "Everyday",
    isNew: true,
    colors: [
      { ...C.cream, image: px(1787039) },
      { ...C.rose, image: px(29169257) },
      { ...C.chocolate, image: px(32071161) },
    ],
    gallery: [
      { url: px(18020063), color: "Chocolate Brown", alt: "Girl in a brown tee and hat" },
      { url: px(37843449), alt: "Girls tee styled with a bow" },
    ],
  },
  {
    slug: "prairie-gingham-pinafore",
    name: "Prairie Gingham Pinafore",
    collectionSlug: "girls",
    sizeType: "kids",
    priceCents: 4800,
    compareAtCents: 5800,
    badge: "Sale",
    shortDescription: "A vintage-inspired gingham pinafore with adjustable straps.",
    description:
      "Woven gingham in warm cream and taupe, cut into a classic pinafore with two front pockets and adjustable wood buttons. Layer it over a tee in the spring, or a knit in the fall.",
    material: "Yarn-dyed cotton gingham with wooden buttons.",
    care: "Machine wash cold. Tumble dry low. Iron on the reverse.",
    occasion: "Family Photos",
    colors: [
      { ...C.gingham, image: px(36780333) },
      { ...C.rose, image: px(29107059) },
      { ...C.cream, image: px(15648209) },
    ],
    gallery: [
      { url: px(1787039), alt: "Girl smiling in a pinafore" },
      { url: px(37843449), alt: "Toddler styling the prairie pinafore" },
    ],
  },
  {
    slug: "little-heart-ruffle-tee",
    name: "Little Heart Ruffle Tee",
    collectionSlug: "girls",
    sizeType: "kids",
    priceCents: 2600,
    shortDescription: "A ruffle-sleeve tee with a hand-drawn heart motif.",
    description:
      "Sweet flutter sleeves, a soft blush body and one small hand-drawn heart over the pocket. Easy to dress up or down, and gentle enough for everyday wear.",
    material: TEE_MATERIAL,
    care: TEE_CARE,
    occasion: "Everyday",
    isNew: true,
    colors: [
      { ...C.blush, image: px(18020063) },
      { ...C.cream, image: px(1787039) },
      { ...C.sage, image: px(15648209) },
    ],
    gallery: [
      { url: px(32071161), alt: "Girl in a soft cotton tee" },
      { url: px(29169257), alt: "Little heart ruffle tee in blush" },
    ],
  },
  {
    slug: "wild-and-free-dino-tee",
    name: "Wild & Free Dino Tee",
    collectionSlug: "boys",
    sizeType: "kids",
    priceCents: 2600,
    shortDescription: "A playful dino graphic on a vintage-washed kids tee.",
    description:
      "Retro-style dinosaurs stamped in muted sage and chocolate on a garment-dyed tee. Tough enough for the backyard, soft enough that he will sleep in it.",
    material: TEE_MATERIAL,
    care: TEE_CARE,
    occasion: "Everyday",
    isBestSeller: true,
    colors: [
      { ...C.cream, image: px(11307006) },
      { ...C.chocolate, image: px(17784282) },
      { ...C.sage, image: px(4006948) },
    ],
    gallery: [
      { url: px(11307017), color: "Vintage Cream", alt: "Boy wearing a cream graphic tee" },
      { url: px(11307016), alt: "Boy in a vintage washed tee" },
    ],
  },
  {
    slug: "little-gentleman-henley",
    name: "Little Gentleman Henley",
    collectionSlug: "boys",
    sizeType: "kids",
    priceCents: 3400,
    shortDescription: "A waffle-knit henley with three horn buttons.",
    description:
      "The sweetest little henley: a soft waffle knit, three horn-look buttons and a collarless neckline that layers perfectly under a button-down or wears solo.",
    material: "60% cotton, 40% recycled cotton waffle knit.",
    care: "Machine wash cold. Tumble dry low.",
    occasion: "Family Photos",
    isNew: true,
    colors: [
      { ...C.taupe, image: px(15210763) },
      { ...C.cream, image: px(11307016) },
      { ...C.chocolate, image: px(5486883) },
    ],
    gallery: [
      { url: px(11307017), alt: "Henley styled with rolled sleeves" },
      { url: px(11307006), alt: "Smiling boy in a warm neutral outfit" },
    ],
  },
  {
    slug: "mamas-boy-graphic-tee",
    name: "Mama's Boy Graphic Tee",
    collectionSlug: "boys",
    sizeType: "kids",
    priceCents: 2400,
    compareAtCents: 3000,
    badge: "Sale",
    shortDescription: "The tee that makes every school run a little sweeter.",
    description:
      "Small hand-lettered print, big personality. Garment-dyed in dusty rose and cream so it matches almost everything in his drawer.",
    material: TEE_MATERIAL,
    care: TEE_CARE,
    occasion: "Everyday",
    colors: [
      { ...C.rose, image: px(11307017) },
      { ...C.cream, image: px(11307016) },
      { ...C.sage, image: px(15210763) },
    ],
    gallery: [
      { url: px(11307006), alt: "Boy smiling in a graphic tee" },
      { url: px(4006948), alt: "Playful pose in a sage tee" },
    ],
  },
  {
    slug: "adventure-awaits-pocket-tee",
    name: "Adventure Awaits Pocket Tee",
    collectionSlug: "boys",
    sizeType: "kids",
    priceCents: 2800,
    shortDescription: "A chest-pocket tee with a tiny embroidered mountain.",
    description:
      "For the explorer in your life. A slub cotton pocket tee with a small embroidered mountain patch, made to survive trails, puddles and long afternoons outside.",
    material: "100% slub cotton jersey with cotton embroidery thread.",
    care: TEE_CARE,
    occasion: "Everyday",
    isNew: true,
    colors: [
      { ...C.taupe, image: px(17784282) },
      { ...C.cream, image: px(11307006) },
      { ...C.chocolate, image: px(4006948) },
    ],
    gallery: [
      { url: px(5486883), alt: "Boy in a relaxed tee with arms crossed" },
      { url: px(15210763), alt: "Adventure pocket tee in warm taupe" },
    ],
  },
  {
    slug: "sweet-and-wild-script-tee",
    name: "Sweet & Wild Script Tee",
    collectionSlug: "adult-shirts",
    sizeType: "adult",
    priceCents: 3200,
    shortDescription: "Our signature hand-lettered script on a relaxed unisex tee.",
    description:
      "The one that started it all. A relaxed, slightly oversized unisex tee with our original hand-lettered script printed in dusty rose. Pre-washed so it drapes just right from day one.",
    material: TEE_MATERIAL,
    care: TEE_CARE,
    occasion: "Everyday",
    isBestSeller: true,
    colors: [
      { ...C.cream, image: "/images/product-tee-cream.jpg" },
      { ...C.chocolate, image: "/images/product-tee-brown.jpg" },
      { ...C.sage, image: px(34156905) },
    ],
    gallery: [
      { url: px(37704838), color: "Vintage Cream", alt: "Cream unisex tee flat lay in sunlight" },
      { url: px(5746084), color: "Chocolate Brown", alt: "Folded brown tee with accessories" },
      { url: px(34156907), color: "Muted Sage", alt: "Folded tees with dried cotton flowers" },
      { url: px(37704849), alt: "Relaxed tee styling in natural light" },
    ],
  },
  {
    slug: "mama-est-script-tee",
    name: "Mama Est. Script Tee",
    collectionSlug: "adult-shirts",
    sizeType: "adult",
    priceCents: 3200,
    compareAtCents: 3800,
    badge: "Best Seller",
    shortDescription: "A wear-every-week mama tee with a custom year option.",
    description:
      "A soft, flattering unisex tee with our hand-lettered Mama Est. design. Add your own year at checkout and we will letter it by hand — our most-gifted tee for Mother's Day.",
    material: TEE_MATERIAL,
    care: TEE_CARE,
    occasion: "Birthday",
    personalization: true,
    isBestSeller: true,
    colors: [
      { ...C.cream, image: px(37704845) },
      { ...C.rose, image: px(37704843) },
      { ...C.chocolate, image: "/images/product-tee-brown.jpg" },
    ],
    gallery: [
      { url: px(37704841), color: "Vintage Cream", alt: "Cream tee laid on warm wood flooring" },
      { url: px(37704849), alt: "Tee details in soft window light" },
      { url: px(4440572), alt: "Folded cotton tees ready to pack" },
    ],
  },
  {
    slug: "cotton-and-coffee-tee",
    name: "Cotton & Coffee Tee",
    collectionSlug: "adult-shirts",
    sizeType: "adult",
    priceCents: 3000,
    shortDescription: "For slow mornings and school runs — our everyday uniform tee.",
    description:
      "A vintage-washed tee with a small hand-drawn coffee cup and cotton sprig. Relaxed fit, slightly longer body and a collar that keeps its shape wash after wash.",
    material: TEE_MATERIAL,
    care: TEE_CARE,
    occasion: "Everyday",
    isNew: true,
    colors: [
      { ...C.taupe, image: px(37704849) },
      { ...C.cream, image: px(37704841) },
      { ...C.chocolate, image: px(5746100) },
    ],
    gallery: [
      { url: px(34156907), alt: "Folded tees with cotton stems" },
      { url: px(4440572), alt: "Soft cotton tee stack" },
    ],
  },
  {
    slug: "sweet-and-wild-family-set",
    name: "Sweet & Wild Matching Family Set",
    collectionSlug: "matching-family",
    sizeType: "family",
    priceCents: 3400,
    shortDescription: "One design, every size — from newborn to 3XL.",
    description:
      "Build your whole crew's look. The Sweet & Wild design is printed on our softest tees in sizes for babies, kids and grown-ups, so everyone is coordinated without wearing a costume. Add each size to your bag separately.",
    material: TEE_MATERIAL,
    care: TEE_CARE,
    occasion: "Family Photos",
    badge: "Family Favorite",
    isBestSeller: true,
    colors: [
      { ...C.cream, image: "/images/family-matching.jpg" },
      { ...C.chocolate, image: px(15816117) },
      { ...C.rose, image: px(9532890) },
    ],
    gallery: [
      { url: "/images/hero-family.jpg", color: "Vintage Cream", alt: "Family in coordinated cream tees at golden hour" },
      { url: px(15196797), color: "Chocolate Brown", alt: "Father and son in matching tees" },
      { url: px(40899159), color: "Dusty Rose", alt: "Outdoor family portrait in coordinated tops" },
      { url: px(19052057), alt: "Family portrait in the countryside" },
    ],
  },
  {
    slug: "mama-and-mini-bow-set",
    name: "Mama & Mini Bow Set",
    collectionSlug: "matching-family",
    sizeType: "family",
    priceCents: 4800,
    compareAtCents: 5800,
    badge: "Sale",
    shortDescription: "A grown-up tee and little dress set with matching bows.",
    description:
      "Our sweetest matching pair: a relaxed mama tee and a twirl dress for your mini, both finished with a dusty rose bow. Photograph-ready in seconds.",
    material: "100% cotton jersey with satin ribbon bows.",
    care: TEE_CARE,
    occasion: "Family Photos",
    colors: [
      { ...C.rose, image: px(9532890) },
      { ...C.cream, image: px(4871799) },
      { ...C.blush, image: px(15604987) },
    ],
    gallery: [
      { url: px(34161900), color: "Dusty Rose", alt: "Family of five in coordinated outfits" },
      { url: "/images/family-matching.jpg", alt: "Coordinated family tops in a farmhouse kitchen" },
      { url: px(6617541), alt: "Family relaxing on a cream blanket" },
    ],
  },
  {
    slug: "christmas-morning-family-set",
    name: "Christmas Morning Family Set",
    collectionSlug: "matching-family",
    sizeType: "family",
    priceCents: 3600,
    shortDescription: "Matching holiday tees for the best photos of the year.",
    description:
      "Soft holiday graphics printed in vintage cream and chocolate, made for Christmas Eve pajama pictures, gift-unwrapping and everything in between. Order early — this one sells out every November.",
    material: TEE_MATERIAL,
    care: TEE_CARE,
    occasion: "Holiday",
    badge: "New",
    isNew: true,
    colors: [
      { ...C.cream, image: px(5522897) },
      { ...C.chocolate, image: px(5522936) },
      { ...C.rose, image: px(10556369) },
    ],
    gallery: [
      { url: "/images/seasonal-flatlay.jpg", color: "Vintage Cream", alt: "Holiday tees styled with pine and dried orange" },
      { url: px(5860078), alt: "Child by the Christmas tree in cozy knits" },
      { url: px(6074064), alt: "Opening gifts under the tree" },
    ],
  },
  {
    slug: "harvest-lane-gingham-set",
    name: "Harvest Lane Gingham Set",
    collectionSlug: "seasonal",
    sizeType: "kids",
    priceCents: 4400,
    compareAtCents: 5400,
    badge: "Fall Favorite",
    shortDescription: "A pumpkin-patch-ready gingham set with a knit vest.",
    description:
      "Warm gingham with a soft knit vest layered over a long-sleeve tee. Built for hayrides, apple picking and the family photo you will actually frame.",
    material: "Yarn-dyed cotton gingham, recycled cotton knit vest.",
    care: "Machine wash cold. Tumble dry low.",
    occasion: "Fall",
    colors: [
      { ...C.gingham, image: px(28259750) },
      { ...C.taupe, image: px(28259753) },
      { ...C.rose, image: px(15648209) },
    ],
    gallery: [
      { url: px(19052057), alt: "Family in autumnal countryside setting" },
      { url: px(4858394), alt: "Gingham set styled with dried florals" },
    ],
  },
  {
    slug: "christmas-morning-graphic-tee",
    name: "Christmas Morning Graphic Tee",
    collectionSlug: "seasonal",
    sizeType: "kids",
    priceCents: 2600,
    shortDescription: "Limited-run holiday graphic in our vintage cream wash.",
    description:
      "A small-batch holiday print with hand-drawn pine sprigs and a tiny bow. Pair it with the matching family version for the photo everyone will keep.",
    material: TEE_MATERIAL,
    care: TEE_CARE,
    occasion: "Holiday",
    badge: "Holiday",
    colors: [
      { ...C.cream, image: "/images/seasonal-flatlay.jpg" },
      { ...C.chocolate, image: px(5860072) },
      { ...C.rose, image: px(10556368) },
    ],
    gallery: [
      { url: px(6074064), alt: "Child opening gifts by the tree" },
      { url: px(5860078), alt: "Cozy holiday morning moment" },
    ],
  },
];

export const SEED_DISCOUNTS = [
  { code: "SWEET10", kind: "percent", value: 10, minSubtotalCents: 0, description: "10% off your order" },
  { code: "COTTON15", kind: "percent", value: 15, minSubtotalCents: 7500, description: "15% off orders over $75" },
  { code: "FREESHIP", kind: "shipping", value: 100, minSubtotalCents: 5000, description: "Free standard shipping over $50" },
  { code: "WELCOME5", kind: "fixed", value: 500, minSubtotalCents: 2500, description: "$5 off your first order" },
];

/** Deterministic pseudo-random so inventory is stable between restarts. */
function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function inventoryFor(productSlug: string, colorName: string, size: string): number {
  const h = hash(`${productSlug}|${colorName}|${size}`);
  if (h % 9 === 0) return 0; // a few honest sell-outs
  return 5 + (h % 22);
}

let seedPromise: Promise<void> | null = null;

async function runSeed() {
  const existing = await db.execute<{ count: string }>(sql`select count(*)::text as count from products`);
  const count = Number(existing.rows[0]?.count ?? "0");
  if (count > 0) return;

  await db.insert(collections).values(SEED_COLLECTIONS).onConflictDoNothing();

  let productSort = 0;
  for (const p of SEED_PRODUCTS) {
    productSort += 1;
    const [inserted] = await db
      .insert(products)
      .values({
        slug: p.slug,
        name: p.name,
        collectionSlug: p.collectionSlug,
        sizeType: p.sizeType,
        priceCents: p.priceCents,
        compareAtCents: p.compareAtCents ?? null,
        badge: p.badge ?? null,
        shortDescription: p.shortDescription,
        description: p.description,
        material: p.material,
        care: p.care,
        occasion: p.occasion,
        processingTime: p.processingTime ?? "Ships in 2–4 business days",
        personalization: p.personalization ?? false,
        isNew: p.isNew ?? false,
        isBestSeller: p.isBestSeller ?? false,
        sortOrder: productSort,
      })
      .returning({ id: products.id });

    if (!inserted) continue;

    const colorIdByName = new Map<string, number>();
    let colorSort = 0;
    for (const color of p.colors) {
      colorSort += 1;
      const [insertedColor] = await db
        .insert(productColors)
        .values({
          productId: inserted.id,
          name: color.name,
          hex: color.hex,
          image: color.image,
          sortOrder: colorSort,
        })
        .returning({ id: productColors.id });
      if (insertedColor) colorIdByName.set(color.name, insertedColor.id);
    }

    const sizes = SIZE_SETS[p.sizeType] ?? KIDS_SIZES;

    for (const color of p.colors) {
      const colorId = colorIdByName.get(color.name);
      if (!colorId) continue;
      let sizeSort = 0;
      const rows = sizes.map((size) => {
        sizeSort += 1;
        return {
          productId: inserted.id,
          colorId,
          size,
          sku: `SCC-${p.slug.slice(0, 8).toUpperCase()}-${color.name.slice(0, 3).toUpperCase()}-${size.replace("/", "")}`,
          inventory: inventoryFor(p.slug, color.name, size),
          sortOrder: sizeSort,
        };
      });
      await db.insert(productVariants).values(rows);
    }

    let imageSort = 0;
    const sharedImages: { productId: number; colorId: number | null; url: string; alt: string | null; sortOrder: number }[] =
      [];
    for (const galleryImage of p.gallery) {
      imageSort += 1;
      sharedImages.push({
        productId: inserted.id,
        colorId: galleryImage.color ? (colorIdByName.get(galleryImage.color) ?? null) : null,
        url: galleryImage.url,
        alt: galleryImage.alt ?? p.name,
        sortOrder: imageSort,
      });
    }
    if (sharedImages.length) await db.insert(productImages).values(sharedImages);
  }

  await db.insert(discountCodes).values(SEED_DISCOUNTS).onConflictDoNothing();
}

/** Lazily seeds the boutique catalog the first time the storefront needs data. */
export async function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runSeed().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  return seedPromise;
}
