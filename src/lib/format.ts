export const FREE_SHIPPING_THRESHOLD_CENTS = 7500;
export const STANDARD_SHIPPING_CENTS = 695;
export const EXPRESS_SHIPPING_CENTS = 1495;

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

const ADULT_SIZE_LABELS = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];

export function sizeKind(size: string): "youth" | "adult" {
  return ADULT_SIZE_LABELS.includes(size) ? "adult" : "youth";
}

export function isOneSize(size: string): boolean {
  return size.toLowerCase() === "one size";
}

/** Rough shipping window label used on product pages and cart summaries. */
export function shippingWindowLabel(method: string): string {
  return method === "express" ? "1–2 business days" : "3–5 business days";
}
