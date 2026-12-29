import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  collections,
  discountCodes,
  orderItems,
  orders,
  productColors,
  productImages,
  products,
  productVariants,
  subscribers,
  contactMessages,
  type Collection,
  type Product,
} from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { formatPrice } from "@/lib/format";

export type CatalogColor = { id: number; name: string; hex: string; image: string };
export type CatalogImage = { id: number; url: string; alt: string | null; colorId: number | null };
export type CatalogVariant = { id: number; colorId: number; size: string; inventory: number };

export type CatalogProduct = Product & {
  colors: CatalogColor[];
  images: CatalogImage[];
  variants: CatalogVariant[];
  collection: Collection | null;
};

export type ProductQuery = {
  collection?: string;
  size?: string;
  color?: string;
  occasion?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  search?: string;
  limit?: number;
};

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Alphabetical" },
];

export const VIRTUAL_COLLECTIONS: Record<
  string,
  { slug: string; name: string; tagline: string; description: string; image: string }
> = {
  "new-arrivals": {
    slug: "new-arrivals",
    name: "New Arrivals",
    tagline: "Just added to the shop",
    description:
      "Fresh prints, new silhouettes and the pieces we could not wait to share. Everything here is in stock and ready to ship.",
    image: "/images/hero-family.jpg",
  },
  "best-sellers": {
    slug: "best-sellers",
    name: "Best Sellers",
    tagline: "Customer favorites",
    description:
      "The designs our community keeps coming back for — restocked often and loved by little ones and grown-ups alike.",
    image: "/images/product-tee-cream.jpg",
  },
  sale: {
    slug: "sale",
    name: "Sale",
    tagline: "Sweet deals, small batch",
    description:
      "Last-chance colorways and seasonal favorites at a gentler price. Once they are gone, they are gone.",
    image: "/images/product-girls-dress.jpg",
  },
};

export { formatPrice } from "@/lib/format";

export function totalInventory(product: CatalogProduct): number {
  return product.variants.reduce((sum, variant) => sum + Math.max(0, variant.inventory), 0);
}

export function isSoldOut(product: CatalogProduct): boolean {
  return totalInventory(product) <= 0;
}

export function comparePriceLabel(product: CatalogProduct): number | null {
  return product.compareAtCents && product.compareAtCents > product.priceCents ? product.compareAtCents : null;
}

async function loadCatalog(): Promise<CatalogProduct[]> {
  await ensureSeeded();

  const [productRows, colorRows, imageRows, variantRows, collectionRows] = await Promise.all([
    db.select().from(products).orderBy(products.sortOrder, products.id),
    db.select().from(productColors).orderBy(productColors.sortOrder, productColors.id),
    db.select().from(productImages).orderBy(productImages.sortOrder, productImages.id),
    db.select().from(productVariants).orderBy(productVariants.sortOrder, productVariants.id),
    db.select().from(collections).orderBy(collections.sortOrder, collections.id),
  ]);

  const collectionBySlug = new Map(collectionRows.map((c) => [c.slug, c]));
  const colorsByProduct = new Map<number, CatalogColor[]>();
  const imagesByProduct = new Map<number, CatalogImage[]>();
  const variantsByProduct = new Map<number, CatalogVariant[]>();

  for (const color of colorRows) {
    const list = colorsByProduct.get(color.productId) ?? [];
    list.push({ id: color.id, name: color.name, hex: color.hex, image: color.image });
    colorsByProduct.set(color.productId, list);
  }
  for (const image of imageRows) {
    const list = imagesByProduct.get(image.productId) ?? [];
    list.push({ id: image.id, url: image.url, alt: image.alt, colorId: image.colorId });
    imagesByProduct.set(image.productId, list);
  }
  for (const variant of variantRows) {
    const list = variantsByProduct.get(variant.productId) ?? [];
    list.push({ id: variant.id, colorId: variant.colorId, size: variant.size, inventory: variant.inventory });
    variantsByProduct.set(variant.productId, list);
  }

  return productRows
    .filter((p) => p.isActive)
    .map((p) => ({
      ...p,
      colors: colorsByProduct.get(p.id) ?? [],
      images: imagesByProduct.get(p.id) ?? [],
      variants: variantsByProduct.get(p.id) ?? [],
      collection: collectionBySlug.get(p.collectionSlug) ?? null,
    }));
}

function matchesCollection(product: CatalogProduct, slug: string): boolean {
  if (slug === "all" || slug === "shop") return true;
  if (slug === "new-arrivals") return product.isNew;
  if (slug === "best-sellers") return product.isBestSeller;
  if (slug === "sale") return Boolean(comparePriceLabel(product));
  return product.collectionSlug === slug;
}

export async function getCollections(): Promise<Collection[]> {
  await ensureSeeded();
  return db.select().from(collections).orderBy(collections.sortOrder, collections.id);
}

export async function getCollection(slug: string): Promise<Collection | null> {
  await ensureSeeded();
  const rows = await db.select().from(collections).where(eq(collections.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getProducts(query: ProductQuery = {}): Promise<CatalogProduct[]> {
  const all = await loadCatalog();
  let result = all;

  if (query.collection) result = result.filter((p) => matchesCollection(p, query.collection as string));

  if (query.color) {
    const target = query.color.toLowerCase();
    result = result.filter((p) => p.colors.some((c) => c.name.toLowerCase() === target));
  }

  if (query.size) {
    const target = query.size;
    result = result.filter((p) =>
      p.variants.some((v) => v.size === target && v.inventory > 0),
    );
  }

  if (query.occasion) {
    const target = query.occasion.toLowerCase();
    result = result.filter((p) => (p.occasion ?? "").toLowerCase() === target);
  }

  if (typeof query.minPrice === "number") {
    result = result.filter((p) => p.priceCents >= (query.minPrice as number) * 100);
  }
  if (typeof query.maxPrice === "number") {
    result = result.filter((p) => p.priceCents <= (query.maxPrice as number) * 100);
  }

  if (query.search) {
    const q = query.search.toLowerCase();
    result = result.filter((p) =>
      [p.name, p.shortDescription, p.description, p.collectionSlug, p.occasion, ...p.colors.map((c) => c.name)]
        .filter(Boolean)
        .some((field) => (field as string).toLowerCase().includes(q)),
    );
  }

  switch (query.sort) {
    case "price-asc":
      result = [...result].sort((a, b) => a.priceCents - b.priceCents);
      break;
    case "price-desc":
      result = [...result].sort((a, b) => b.priceCents - a.priceCents);
      break;
    case "name":
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "newest":
      result = [...result].sort((a, b) => Number(b.isNew) - Number(a.isNew) || a.sortOrder - b.sortOrder);
      break;
    default:
      result = [...result].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  return typeof query.limit === "number" ? result.slice(0, query.limit) : result;
}

export async function getProductBySlug(slug: string): Promise<CatalogProduct | null> {
  const all = await loadCatalog();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedProducts(product: CatalogProduct, limit = 4): Promise<CatalogProduct[]> {
  const all = await loadCatalog();
  const sameCollection = all.filter((p) => p.id !== product.id && p.collectionSlug === product.collectionSlug);
  const others = all.filter((p) => p.id !== product.id && p.collectionSlug !== product.collectionSlug);
  return [...sameCollection, ...others].slice(0, limit);
}

/** Filters shown in the collection sidebar. */
export async function getFacets(): Promise<{
  sizes: string[];
  colors: { name: string; hex: string }[];
  occasions: string[];
  priceRange: { min: number; max: number };
}> {
  const all = await loadCatalog();
  const sizeSet = new Set<string>();
  const colorMap = new Map<string, string>();
  const occasionSet = new Set<string>();
  let min = Number.MAX_SAFE_INTEGER;
  let max = 0;

  for (const p of all) {
    p.variants.forEach((v) => sizeSet.add(v.size));
    p.colors.forEach((c) => colorMap.set(c.name, c.hex));
    if (p.occasion) occasionSet.add(p.occasion);
    min = Math.min(min, p.priceCents);
    max = Math.max(max, p.priceCents);
  }

  const sizeOrder = ["0-3M", "3-6M", "6-12M", "12-18M", "18-24M", "2T", "3T", "4T", "5/6", "7/8", "S", "M", "L", "XL", "2XL", "3XL"];

  return {
    sizes: [...sizeSet].sort((a, b) => sizeOrder.indexOf(a) - sizeOrder.indexOf(b)),
    colors: [...colorMap.entries()].map(([name, hex]) => ({ name, hex })),
    occasions: [...occasionSet].sort(),
    priceRange: { min: min / 100, max: max / 100 },
  };
}

/* ------------------------------- discounts -------------------------------- */

export type DiscountResult = {
  valid: boolean;
  code: string;
  kind: string;
  value: number;
  description: string;
  discountCents: number;
  freeShipping: boolean;
  message: string;
};

export async function validateDiscount(rawCode: string, subtotalCents: number): Promise<DiscountResult> {
  const code = rawCode.trim().toUpperCase();
  const invalid: DiscountResult = {
    valid: false,
    code,
    kind: "percent",
    value: 0,
    description: "",
    discountCents: 0,
    freeShipping: false,
    message: "That code is not valid.",
  };
  if (!code) return { ...invalid, message: "Enter a discount code." };

  await ensureSeeded();
  const rows = await db.select().from(discountCodes).where(eq(discountCodes.code, code)).limit(1);
  const row = rows[0];
  if (!row || !row.isActive) return invalid;
  if (subtotalCents < row.minSubtotalCents) {
    return {
      ...invalid,
      code,
      message: `Spend ${formatPrice(row.minSubtotalCents)} to use ${code}.`,
    };
  }

  let discountCents = 0;
  let freeShipping = false;
  if (row.kind === "percent") {
    discountCents = Math.round((subtotalCents * row.value) / 100);
  } else if (row.kind === "fixed") {
    discountCents = Math.min(row.value, subtotalCents);
  } else if (row.kind === "shipping") {
    freeShipping = true;
  }

  return {
    valid: true,
    code: row.code,
    kind: row.kind,
    value: row.value,
    description: row.description ?? "",
    discountCents,
    freeShipping,
    message: `${row.code} applied — ${row.description ?? "discount added"}.`,
  };
}

/* -------------------------------- shipping -------------------------------- */

export const SHIPPING_METHODS = [
  { id: "standard", label: "Standard shipping", detail: "3–5 business days", cents: 695, freeOver: 7500 },
  { id: "express", label: "Express shipping", detail: "1–2 business days", cents: 1495, freeOver: null },
] as const;

export function shippingFor(methodId: string, subtotalAfterDiscount: number, freeShippingCode = false): number {
  const method = SHIPPING_METHODS.find((m) => m.id === methodId) ?? SHIPPING_METHODS[0];
  if (method.freeOver !== null && subtotalAfterDiscount >= method.freeOver) return 0;
  if (freeShippingCode && method.id === "standard") return 0;
  return method.cents;
}

/* --------------------------------- orders --------------------------------- */

export type OrderLineInput = {
  productId: number | null;
  variantId: number | null;
  name: string;
  color: string | null;
  size: string | null;
  unitPriceCents: number;
  quantity: number;
  image: string | null;
  personalization?: string | null;
};

export type CreateOrderInput = {
  email: string;
  customerName: string;
  phone?: string | null;
  shippingAddress: Record<string, string>;
  shippingMethod: string;
  paymentMethod: string;
  discountCode?: string | null;
  note?: string | null;
  items: OrderLineInput[];
};

export async function createOrder(input: CreateOrderInput) {
  await ensureSeeded();

  const subtotalCents = input.items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);
  let discountCents = 0;
  let freeShipping = false;
  let appliedCode: string | null = null;

  if (input.discountCode) {
    const result = await validateDiscount(input.discountCode, subtotalCents);
    if (result.valid) {
      discountCents = result.discountCents;
      freeShipping = result.freeShipping;
      appliedCode = result.code;
    }
  }

  const shippingCents = shippingFor(input.shippingMethod, subtotalCents - discountCents, freeShipping);
  const totalCents = Math.max(0, subtotalCents - discountCents) + shippingCents;
  const orderNumber = `SC-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;

  const [order] = await db
    .insert(orders)
    .values({
      orderNumber,
      email: input.email,
      customerName: input.customerName,
      phone: input.phone ?? null,
      shippingAddress: input.shippingAddress,
      shippingMethod: input.shippingMethod,
      paymentMethod: input.paymentMethod,
      discountCode: appliedCode,
      subtotalCents,
      discountCents,
      shippingCents,
      totalCents,
      status: "pending",
      note: input.note ?? null,
    })
    .returning();

  if (!order) throw new Error("Unable to create order");

  if (input.items.length) {
    await db.insert(orderItems).values(
      input.items.map((item) => ({
        orderId: order.id,
        productId: item.productId,
        variantId: item.variantId,
        name: item.name,
        color: item.color,
        size: item.size,
        unitPriceCents: item.unitPriceCents,
        quantity: item.quantity,
        image: item.image,
        personalization: item.personalization ?? null,
      })),
    );
  }

  // Reserve inventory exactly like Shopify's inventory ledger would.
  for (const item of input.items) {
    if (!item.variantId) continue;
    await db
      .update(productVariants)
      .set({ inventory: sql`greatest(${productVariants.inventory} - ${item.quantity}, 0)` })
      .where(eq(productVariants.id, item.variantId));
  }

  return order;
}

export async function getOrderByNumber(orderNumber: string) {
  await ensureSeeded();
  const rows = await db.select().from(orders).where(eq(orders.orderNumber, orderNumber)).limit(1);
  const order = rows[0];
  if (!order) return null;
  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
  return { order, items };
}

export async function getRecentOrders(limit = 25) {
  await ensureSeeded();
  return db.select().from(orders).orderBy(desc(orders.createdAt)).limit(limit);
}

/* ------------------------------- marketing -------------------------------- */

export async function addSubscriber(input: { email: string; phone?: string; smsConsent?: boolean; source?: string }) {
  await ensureSeeded();
  await db.insert(subscribers).values({
    email: input.email.toLowerCase(),
    phone: input.phone?.trim() ? input.phone.trim() : null,
    smsConsent: Boolean(input.smsConsent),
    source: input.source ?? "newsletter",
  });
}

export async function addContactMessage(input: { name: string; email: string; subject?: string | null; message: string }) {
  await ensureSeeded();
  await db.insert(contactMessages).values({
    name: input.name,
    email: input.email,
    subject: input.subject ?? null,
    message: input.message,
  });
}

/* ------------------------------ admin helpers ----------------------------- */

export async function getStoreStats() {
  await ensureSeeded();
  const [productCount] = await db.select({ value: sql<number>`count(*)::int` }).from(products);
  const [orderStats] = await db
    .select({
      count: sql<number>`count(*)::int`,
      revenue: sql<number>`coalesce(sum(${orders.totalCents}), 0)::int`,
    })
    .from(orders);
  const [subscriberCount] = await db.select({ value: sql<number>`count(*)::int` }).from(subscribers);
  const [lowStock] = await db
    .select({ value: sql<number>`count(*)::int` })
    .from(productVariants)
    .where(sql`${productVariants.inventory} <= 2`);
  return {
    products: productCount?.value ?? 0,
    orders: orderStats?.count ?? 0,
    revenueCents: orderStats?.revenue ?? 0,
    subscribers: subscriberCount?.value ?? 0,
    lowStock: lowStock?.value ?? 0,
  };
}

export async function getDiscountCodes() {
  await ensureSeeded();
  return db.select().from(discountCodes).orderBy(desc(discountCodes.createdAt));
}

export async function createDiscountCode(input: {
  code: string;
  kind: string;
  value: number;
  minSubtotalCents: number;
  description: string;
}) {
  await ensureSeeded();
  await db
    .insert(discountCodes)
    .values({
      code: input.code.trim().toUpperCase(),
      kind: input.kind,
      value: input.value,
      minSubtotalCents: input.minSubtotalCents,
      description: input.description,
      isActive: true,
    })
    .onConflictDoUpdate({
      target: discountCodes.code,
      set: {
        kind: input.kind,
        value: input.value,
        minSubtotalCents: input.minSubtotalCents,
        description: input.description,
        isActive: true,
      },
    });
}

export async function updateVariantInventory(variantId: number, inventory: number) {
  await ensureSeeded();
  await db
    .update(productVariants)
    .set({ inventory: Math.max(0, Math.floor(inventory)) })
    .where(eq(productVariants.id, variantId));
}

export async function updateProductBasics(productId: number, input: { priceCents?: number; isActive?: boolean; isNew?: boolean; isBestSeller?: boolean }) {
  await ensureSeeded();
  const patch: Record<string, unknown> = {};
  if (typeof input.priceCents === "number") patch.priceCents = Math.max(0, Math.round(input.priceCents));
  if (typeof input.isActive === "boolean") patch.isActive = input.isActive;
  if (typeof input.isNew === "boolean") patch.isNew = input.isNew;
  if (typeof input.isBestSeller === "boolean") patch.isBestSeller = input.isBestSeller;
  if (!Object.keys(patch).length) return;
  await db.update(products).set(patch).where(eq(products.id, productId));
}

export async function createProduct(input: {
  name: string;
  collectionSlug: string;
  sizeType: string;
  priceCents: number;
  imageUrl: string;
  colorName: string;
  colorHex: string;
  sizes: string[];
  description?: string;
}) {
  await ensureSeeded();
  const slugBase = input.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const slug = slugBase || `style-${Date.now()}`;

  const [product] = await db
    .insert(products)
    .values({
      slug,
      name: input.name,
      collectionSlug: input.collectionSlug,
      sizeType: input.sizeType,
      priceCents: input.priceCents,
      shortDescription: input.description ?? `New ${input.name} from Sugar & Cotton Co.`,
      description: input.description ?? "",
      material: "100% combed ring-spun cotton.",
      care: "Machine wash cold, tumble dry low.",
      occasion: "Everyday",
      processingTime: "Ships in 2–4 business days",
      isNew: true,
      sortOrder: 999,
    })
    .onConflictDoNothing()
    .returning();

  if (!product) return null;

  const [color] = await db
    .insert(productColors)
    .values({
      productId: product.id,
      name: input.colorName || "Vintage Cream",
      hex: input.colorHex || "#F2EADB",
      image: input.imageUrl || "/images/product-tee-cream.jpg",
      sortOrder: 1,
    })
    .returning();

  if (color) {
    const sizes = input.sizes.length ? input.sizes : ["2T", "3T", "4T"];
    await db.insert(productVariants).values(
      sizes.map((size, index) => ({
        productId: product.id,
        colorId: color.id,
        size,
        sku: `SCC-${slug.slice(0, 8).toUpperCase()}-${size}`,
        inventory: 12,
        sortOrder: index + 1,
      })),
    );
  }

  return product;
}

export async function updateOrderStatus(orderId: number, status: string) {
  await ensureSeeded();
  await db.update(orders).set({ status }).where(eq(orders.id, orderId));
}

export async function addColorway(input: {
  productId: number;
  name: string;
  hex: string;
  imageUrl: string;
  sizes: string[];
}) {
  await ensureSeeded();
  const [product] = await db.select().from(products).where(eq(products.id, input.productId)).limit(1);
  if (!product) return null;

  const existing = await db.select().from(productColors).where(eq(productColors.productId, input.productId));
  const [color] = await db
    .insert(productColors)
    .values({
      productId: input.productId,
      name: input.name,
      hex: input.hex || "#F2EADB",
      image: input.imageUrl || existing[0]?.image || "/images/product-tee-cream.jpg",
      sortOrder: existing.length + 1,
    })
    .returning();

  if (!color) return null;

  const sizes = input.sizes.length ? input.sizes : ["2T", "3T", "4T"];
  await db
    .insert(productVariants)
    .values(
      sizes.map((size, index) => ({
        productId: input.productId,
        colorId: color.id,
        size,
        sku: `SCC-${product.slug.slice(0, 8).toUpperCase()}-${color.name.slice(0, 3).toUpperCase()}-${size.replace("/", "")}`,
        inventory: 10,
        sortOrder: index + 1,
      })),
    )
    .onConflictDoNothing();

  return color;
}

export async function createCollection(input: {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
}) {
  await ensureSeeded();
  const slug = input.slug
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  if (!slug) return null;

  await db
    .insert(collections)
    .values({
      slug,
      name: input.name,
      tagline: input.tagline,
      description: input.description,
      image: input.image || "/images/hero-family.jpg",
      sortOrder: 90,
    })
    .onConflictDoNothing();

  return slug;
}

export async function getSubscribers(limit = 25) {
  await ensureSeeded();
  return db.select().from(subscribers).orderBy(desc(subscribers.createdAt)).limit(limit);
}

export async function getContactMessages(limit = 25) {
  await ensureSeeded();
  return db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(limit);
}

/** Health probe used by /api/health. */
export async function pingDatabase() {
  const result = await db.execute<{ ok: number }>(sql`select 1 as ok`);
  return result.rows.length > 0;
}

export async function getActiveProductCount() {
  await ensureSeeded();
  const rows = await db
    .select({ value: sql<number>`count(*)::int` })
    .from(products)
    .where(and(eq(products.isActive, true)));
  return rows[0]?.value ?? 0;
}
