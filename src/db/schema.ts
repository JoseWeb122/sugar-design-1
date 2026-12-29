import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

/**
 * Sugar & Cotton Co. commerce schema.
 *
 * The data model intentionally mirrors Shopify's product model so the storefront
 * can be repointed at the Shopify Storefront API without touching the UI layer:
 *   collections        -> Shopify Collection
 *   products           -> Shopify Product
 *   product_colors     -> option 1 ("Color") + colour-specific media mapping
 *   product_variants   -> Shopify ProductVariant (color + size + inventory)
 *   product_images     -> Shopify ProductImage (optionally bound to a colour)
 *   orders/order_items -> Shopify Order / LineItem
 *   discount_codes     -> Shopify DiscountCodeBasic
 */

export const collections = pgTable("collections", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline"),
  description: text("description"),
  image: text("image"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  collectionSlug: text("collection_slug").notNull(),
  sizeType: text("size_type").notNull().default("kids"), // baby | kids | adult
  priceCents: integer("price_cents").notNull(),
  compareAtCents: integer("compare_at_cents"),
  badge: text("badge"),
  shortDescription: text("short_description"),
  description: text("description"),
  material: text("material"),
  care: text("care"),
  occasion: text("occasion"),
  processingTime: text("processing_time"),
  personalization: boolean("personalization").notNull().default(false),
  isNew: boolean("is_new").notNull().default(false),
  isBestSeller: boolean("is_best_seller").notNull().default(false),
  isActive: boolean("is_active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const productColors = pgTable("product_colors", {
  id: serial("id").primaryKey(),
  productId: integer("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  hex: text("hex").notNull(),
  /** Primary photo for this colourway (Shopify: variant-linked media). */
  image: text("image").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const productImages = pgTable("product_images", {
  id: serial("id").primaryKey(),
  productId: integer("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  /** When set, this image is only shown while that colour is selected. */
  colorId: integer("color_id").references(() => productColors.id, { onDelete: "cascade" }),
  url: text("url").notNull(),
  alt: text("alt"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const productVariants = pgTable(
  "product_variants",
  {
    id: serial("id").primaryKey(),
    productId: integer("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    colorId: integer("color_id")
      .notNull()
      .references(() => productColors.id, { onDelete: "cascade" }),
    size: text("size").notNull(),
    sku: text("sku"),
    inventory: integer("inventory").notNull().default(0),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => [uniqueIndex("product_variants_color_size_idx").on(table.productId, table.colorId, table.size)],
);

export const discountCodes = pgTable("discount_codes", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  kind: text("kind").notNull().default("percent"), // percent | fixed | shipping
  value: integer("value").notNull().default(0), // percent points or cents
  minSubtotalCents: integer("min_subtotal_cents").notNull().default(0),
  description: text("description"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  email: text("email").notNull(),
  customerName: text("customer_name").notNull(),
  phone: text("phone"),
  shippingAddress: jsonb("shipping_address").notNull(),
  shippingMethod: text("shipping_method").notNull().default("standard"),
  paymentMethod: text("payment_method").notNull().default("shopify_pending"),
  discountCode: text("discount_code"),
  subtotalCents: integer("subtotal_cents").notNull(),
  discountCents: integer("discount_cents").notNull().default(0),
  shippingCents: integer("shipping_cents").notNull().default(0),
  totalCents: integer("total_cents").notNull(),
  status: text("status").notNull().default("pending"), // pending | paid | fulfilled | cancelled
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productId: integer("product_id"),
  variantId: integer("variant_id"),
  name: text("name").notNull(),
  color: text("color"),
  size: text("size"),
  unitPriceCents: integer("unit_price_cents").notNull(),
  quantity: integer("quantity").notNull(),
  image: text("image"),
  personalization: text("personalization"),
});

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  phone: text("phone"),
  smsConsent: boolean("sms_consent").notNull().default(false),
  source: text("source").notNull().default("newsletter"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Collection = typeof collections.$inferSelect;
export type Product = typeof products.$inferSelect;
export type ProductColor = typeof productColors.$inferSelect;
export type ProductImage = typeof productImages.$inferSelect;
export type ProductVariant = typeof productVariants.$inferSelect;
export type DiscountCode = typeof discountCodes.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
