"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  addColorway,
  createCollection,
  createDiscountCode,
  createProduct,
  updateOrderStatus,
  updateProductBasics,
  updateVariantInventory,
} from "@/lib/catalog";

export async function saveInventoryAction(formData: FormData) {
  const updates: Promise<void>[] = [];

  for (const [key, value] of formData.entries()) {
    if (!key.startsWith("inventory:")) continue;
    const variantId = Number(key.split(":")[1]);
    const quantity = Number(value);
    if (Number.isFinite(variantId) && Number.isFinite(quantity)) {
      updates.push(updateVariantInventory(variantId, quantity));
    }
  }

  await Promise.all(updates);
  revalidatePath("/admin/inventory");
  revalidatePath("/admin");
}

export async function updateProductAction(formData: FormData) {
  const productId = Number(formData.get("productId"));
  if (!Number.isFinite(productId)) return;

  const priceDollars = Number(formData.get("price"));
  await updateProductBasics(productId, {
    priceCents: Number.isFinite(priceDollars) ? Math.round(priceDollars * 100) : undefined,
    isActive: formData.get("isActive") === "on",
    isNew: formData.get("isNew") === "on",
    isBestSeller: formData.get("isBestSeller") === "on",
  });

  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function createProductAction(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;

  const priceDollars = Number(formData.get("price"));
  const sizes = String(formData.get("sizes") ?? "")
    .split(",")
    .map((size) => size.trim())
    .filter(Boolean);

  await createProduct({
    name,
    collectionSlug: String(formData.get("collectionSlug") ?? "baby-toddler"),
    sizeType: String(formData.get("sizeType") ?? "kids"),
    priceCents: Number.isFinite(priceDollars) ? Math.round(priceDollars * 100) : 2800,
    imageUrl: String(formData.get("imageUrl") ?? "").trim(),
    colorName: String(formData.get("colorName") ?? "Vintage Cream").trim(),
    colorHex: String(formData.get("colorHex") ?? "#F2EADB").trim(),
    sizes,
    description: String(formData.get("description") ?? "").trim(),
  });

  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/collections");
  redirect("/admin/products?created=1");
}

export async function createDiscountAction(formData: FormData) {
  const code = String(formData.get("code") ?? "").trim().toUpperCase();
  if (!code) return;

  const kind = String(formData.get("kind") ?? "percent");
  const rawValue = Number(formData.get("value"));
  const minSubtotal = Number(formData.get("minSubtotal"));

  await createDiscountCode({
    code,
    kind,
    value: kind === "percent" || kind === "shipping" ? Math.round(rawValue) : Math.round(rawValue * 100),
    minSubtotalCents: Number.isFinite(minSubtotal) ? Math.round(minSubtotal * 100) : 0,
    description: String(formData.get("description") ?? "").trim() || `${code} promotion`,
  });

  revalidatePath("/admin");
}

export async function updateOrderStatusAction(formData: FormData) {
  const orderId = Number(formData.get("orderId"));
  const status = String(formData.get("status") ?? "pending");
  if (!Number.isFinite(orderId)) return;

  await updateOrderStatus(orderId, status);
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
}

export async function addColorwayAction(formData: FormData) {
  const productId = Number(formData.get("productId"));
  const name = String(formData.get("colorName") ?? "").trim();
  if (!Number.isFinite(productId) || !name) return;

  const sizes = String(formData.get("sizes") ?? "")
    .split(",")
    .map((size) => size.trim())
    .filter(Boolean);

  await addColorway({
    productId,
    name,
    hex: String(formData.get("colorHex") ?? "#F2EADB").trim(),
    imageUrl: String(formData.get("imageUrl") ?? "").trim(),
    sizes,
  });

  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function createCollectionAction(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();
  if (!name || !slug) return;

  await createCollection({
    slug,
    name,
    tagline: String(formData.get("tagline") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    image: String(formData.get("image") ?? "").trim(),
  });

  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/collections");
}
