export const BRAND = {
  name: "Sugar & Cotton Co.",
  tagline: "Sweet Styles for Every Season",
  email: "hello@sugarandcottonco.com",
  phone: "(479) 555-0184",
  address: "108 Whitewash Lane, Bentonville, AR 72712",
  hours: "Mon–Fri, 9am–4pm CST",
  freeShippingThreshold: 7500,
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  pinterest: "https://www.pinterest.com/",
};

export const ANNOUNCEMENTS = [
  "Sweet Styles for Every Season | Discover Our Latest Arrivals",
  "Free shipping on orders over $75",
  "New: Christmas Morning matching family sets are here",
];

export type MegaLink = { label: string; href: string; note?: string };

export type NavItem = {
  label: string;
  href: string;
  /** Key used to look up a mega-menu panel */
  mega?: string;
  accent?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Baby & Toddler", href: "/collections/baby-toddler", mega: "baby-toddler" },
  { label: "Girls", href: "/collections/girls", mega: "girls" },
  { label: "Boys", href: "/collections/boys", mega: "boys" },
  { label: "Adult Shirts", href: "/collections/adult-shirts", mega: "adult-shirts" },
  { label: "Matching Family Shirts", href: "/collections/matching-family", mega: "matching-family" },
  { label: "Seasonal & Holiday", href: "/collections/seasonal", mega: "seasonal" },
  { label: "Best Sellers", href: "/collections/best-sellers" },
  { label: "Sale", href: "/collections/sale", accent: true },
  { label: "Contact Us", href: "/contact" },
];

export const MEGA_MENUS: Record<
  string,
  { title: string; tagline: string; image: string; href: string; links: MegaLink[] }
> = {
  "baby-toddler": {
    title: "Baby & Toddler",
    tagline: "Organic cottons for the smallest sweethearts",
    image: "https://images.pexels.com/photos/4858394/pexels-photo-4858394.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=900&h=1100&fit=crop",
    href: "/collections/baby-toddler",
    links: [
      { label: "Shop all baby & toddler", href: "/collections/baby-toddler" },
      { label: "Under $30", href: "/collections/baby-toddler?maxPrice=30" },
      { label: "Everyday basics", href: "/collections/baby-toddler?occasion=Everyday" },
      { label: "Baby shower gifts", href: "/collections/baby-toddler?occasion=Baby%20Shower" },
      { label: "Sizes 0–12 months", href: "/collections/baby-toddler?size=0-3M" },
    ],
  },
  girls: {
    title: "Girls",
    tagline: "Bows, ruffles and everyday twirl",
    image: "https://images.pexels.com/photos/37843449/pexels-photo-37843449.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=900&h=1100&fit=crop",
    href: "/collections/girls",
    links: [
      { label: "Shop all girls", href: "/collections/girls" },
      { label: "Twirl dresses & sets", href: "/collections/girls?maxPrice=60" },
      { label: "Family photo ready", href: "/collections/girls?occasion=Family%20Photos" },
      { label: "Everyday tees", href: "/collections/girls?occasion=Everyday" },
      { label: "Under $30", href: "/collections/girls?maxPrice=30" },
    ],
  },
  boys: {
    title: "Boys",
    tagline: "Playground-ready classics in earthy tones",
    image: "https://images.pexels.com/photos/11307006/pexels-photo-11307006.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=900&h=1100&fit=crop",
    href: "/collections/boys",
    links: [
      { label: "Shop all boys", href: "/collections/boys" },
      { label: "Graphic tees", href: "/collections/boys?occasion=Everyday" },
      { label: "Family photo ready", href: "/collections/boys?occasion=Family%20Photos" },
      { label: "Vintage cream tees", href: "/collections/boys?color=Vintage%20Cream" },
      { label: "Under $30", href: "/collections/boys?maxPrice=30" },
    ],
  },
  "adult-shirts": {
    title: "Adult Shirts",
    tagline: "The same soft cotton, cut for grown-ups",
    image: "/images/product-tee-cream.jpg",
    href: "/collections/adult-shirts",
    links: [
      { label: "Shop all adult shirts", href: "/collections/adult-shirts" },
      { label: "Best selling tees", href: "/collections/best-sellers" },
      { label: "Chocolate brown tees", href: "/collections/adult-shirts?color=Chocolate%20Brown" },
      { label: "Personalized styles", href: "/collections/adult-shirts?occasion=Birthday" },
      { label: "Under $32", href: "/collections/adult-shirts?maxPrice=32" },
    ],
  },
  "matching-family": {
    title: "Matching Family Shirts",
    tagline: "One design, every size — newborn to 3XL",
    image: "/images/family-matching.jpg",
    href: "/collections/matching-family",
    links: [
      { label: "Shop all family sets", href: "/collections/matching-family" },
      { label: "Family photo ready", href: "/collections/matching-family?occasion=Family%20Photos" },
      { label: "Holiday matching sets", href: "/collections/matching-family?occasion=Holiday" },
      { label: "Mama & mini sets", href: "/collections/matching-family?color=Dusty%20Rose" },
      { label: "Family favorites", href: "/collections/best-sellers" },
    ],
  },
  seasonal: {
    title: "Seasonal & Holiday",
    tagline: "Small-batch collections that come and go",
    image: "/images/seasonal-flatlay.jpg",
    href: "/collections/seasonal",
    links: [
      { label: "Shop all seasonal", href: "/collections/seasonal" },
      { label: "Christmas & holiday", href: "/collections/seasonal?occasion=Holiday" },
      { label: "Fall harvest", href: "/collections/seasonal?occasion=Fall" },
      { label: "On sale now", href: "/collections/sale" },
      { label: "New arrivals", href: "/collections/new-arrivals" },
    ],
  },
};

export const VALUE_PROPS = [
  { title: "Small-batch printed", copy: "Hand-pulled screens, printed in-house in Arkansas." },
  { title: "Free shipping over $75", copy: "Carbon-neutral 3–5 day delivery across the US." },
  { title: "Easy 30-day returns", copy: "Unworn styles can be exchanged or returned." },
  { title: "Newborn to 3XL", copy: "Coordinating sizes for the entire family." },
];

export const TESTIMONIALS = [
  {
    name: "Haley M.",
    location: "Bentonville, AR",
    rating: 5,
    quote:
      "Our matching Christmas set was the hit of the family party. The cotton is so soft — my daughter has worn hers every single day since.",
    label: "Sample review",
  },
  {
    name: "Jordan T.",
    location: "Franklin, TN",
    rating: 5,
    quote:
      "I ordered the dusty rose twirl dress for photos and it arrived in three days, wrapped beautifully. Grandmother approved.",
    label: "Sample review",
  },
  {
    name: "Amanda R.",
    location: "Waco, TX",
    rating: 5,
    quote:
      "The bodysuits are the only ones that survived my son's first year without fading or pilling. We keep reordering the cream ones.",
    label: "Sample review",
  },
  {
    name: "Kate B.",
    location: "Savannah, GA",
    rating: 5,
    quote:
      "Sizing guidance was spot on for our whole crew — newborn to 3XL, one design. It felt like a boutique experience online.",
    label: "Sample review",
  },
  {
    name: "Morgan L.",
    location: "Belton, MO",
    rating: 4,
    quote:
      "Bought the mama tee as a gift for my sister and ended up ordering one for myself. The lettering is gorgeous in person.",
    label: "Sample review",
  },
];

export const INSTAGRAM_TILES = [
  { url: "/images/hero-family.jpg", alt: "Family in coordinating cream tees at golden hour" },
  {
    url: "https://images.pexels.com/photos/37843449/pexels-photo-37843449.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=700&h=700&fit=crop",
    alt: "Toddler in a vintage floral dress with a bow",
  },
  { url: "/images/product-bodysuit.jpg", alt: "Organic cotton baby bodysuit flat lay" },
  {
    url: "https://images.pexels.com/photos/11307006/pexels-photo-11307006.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=700&h=700&fit=crop",
    alt: "Smiling boy in a vintage cream tee",
  },
  { url: "/images/family-matching.jpg", alt: "Matching family tees in a farmhouse kitchen" },
  {
    url: "https://images.pexels.com/photos/6168152/pexels-photo-6168152.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=700&h=700&fit=crop",
    alt: "Cotton plant detail",
  },
];

export const FOOTER_SHOP_LINKS = [
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Best Sellers", href: "/collections/best-sellers" },
  { label: "Baby & Toddler", href: "/collections/baby-toddler" },
  { label: "Girls", href: "/collections/girls" },
  { label: "Boys", href: "/collections/boys" },
  { label: "Adult Shirts", href: "/collections/adult-shirts" },
  { label: "Matching Family", href: "/collections/matching-family" },
  { label: "Sale", href: "/collections/sale" },
];

export const FOOTER_HELP_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Shipping & Processing", href: "/shipping" },
  { label: "Returns & Exchanges", href: "/returns" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];
