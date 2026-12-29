"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Heart, Plus, X } from "lucide-react";
import type { CatalogProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { useCart, useToast, useWishlist } from "@/components/providers/StoreProvider";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: CatalogProduct;
  priority?: boolean;
}) {
  const cart = useCart();
  const wishlist = useWishlist();
  const { toast } = useToast();
  const [colorIndex, setColorIndex] = useState(0);
  const [quickOpen, setQuickOpen] = useState(false);

  const color = product.colors[colorIndex] ?? product.colors[0];
  const variantsForColor = useMemo(
    () => product.variants.filter((variant) => variant.colorId === color?.id),
    [product.variants, color?.id],
  );
  const availableSizes = variantsForColor.filter((variant) => variant.inventory > 0);
  const colorStock = variantsForColor.reduce((sum, variant) => sum + Math.max(0, variant.inventory), 0);
  const salePrice = product.compareAtCents && product.compareAtCents > product.priceCents ? product.compareAtCents : null;
  const isWishlisted = wishlist.has(product.slug);

  const handleQuickAdd = (variantId: number, size: string) => {
    if (!color) return;
    cart.addItem({
      productId: product.id,
      variantId,
      slug: product.slug,
      name: product.name,
      color: color.name,
      colorHex: color.hex,
      size,
      priceCents: product.priceCents,
      compareAtCents: product.compareAtCents,
      image: color.image,
      personalization: null,
    });
    setQuickOpen(false);
    toast(`${product.name} (${size}) added to your bag`);
  };

  const availabilityLabel =
    colorStock === 0
      ? `Sold out in ${color?.name}`
      : colorStock <= 8
        ? `Only ${colorStock} left in ${color?.name}`
        : `In stock · ships in 2–4 days`;

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-gingham/50 bg-ivory"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream">
        <Link href={`/products/${product.slug}`} className="absolute inset-0" aria-label={product.name}>
          {color && (
            <Image
              src={color.image}
              alt={`${product.name} in ${color.name}`}
              fill
              priority={priority}
              sizes="(min-width: 1280px) 320px, (min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
            />
          )}
        </Link>

        {product.badge && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-rose px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-cream shadow-soft">
            {product.badge}
          </span>
        )}
        {salePrice && !product.badge && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-chocolate px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-cream">
            Sale
          </span>
        )}

        <button
          type="button"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() =>
            color &&
            wishlist.toggle({
              slug: product.slug,
              name: product.name,
              priceCents: product.priceCents,
              compareAtCents: product.compareAtCents,
              image: color.image,
            })
          }
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 text-chocolate shadow-soft backdrop-blur transition-all duration-300 hover:bg-ivory"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${isWishlisted ? "fill-rose text-rose" : "text-chocolate/70"}`}
            strokeWidth={1.5}
          />
        </button>

        {/* Quick add */}
        <div className="absolute inset-x-3 bottom-3">
          {quickOpen ? (
            <div className="rounded-md border border-gingham/60 bg-ivory/97 p-3 shadow-boutique backdrop-blur">
              <div className="flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-[0.16em] text-chocolate/70">
                  Select a size · {color?.name}
                </p>
                <button
                  type="button"
                  aria-label="Close quick add"
                  onClick={() => setQuickOpen(false)}
                  className="text-chocolate/50 hover:text-rose"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>
              {availableSizes.length ? (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {availableSizes.map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => handleQuickAdd(variant.id, variant.size)}
                      className="rounded border border-gingham px-2.5 py-1.5 text-[11px] text-chocolate transition-colors hover:border-chocolate hover:bg-chocolate hover:text-cream"
                    >
                      {variant.size}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-xs text-chocolate/60">
                  Sold out in this color.{" "}
                  <Link href={`/products/${product.slug}`} className="underline">
                    Try another shade
                  </Link>
                </p>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setQuickOpen(true)}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-chocolate px-4 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-cream opacity-0 shadow-soft transition-all duration-400 hover:bg-espresso group-hover:opacity-100 max-lg:opacity-100"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.8} /> Quick Add
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/products/${product.slug}`}
            className="font-serif text-[19px] leading-tight text-chocolate transition-colors hover:text-rose"
          >
            {product.name}
          </Link>
          <div className="shrink-0 text-right">
            <p className="font-serif text-lg text-chocolate">{formatPrice(product.priceCents)}</p>
            {salePrice && <p className="text-[11px] text-chocolate/45 line-through">{formatPrice(salePrice)}</p>}
          </div>
        </div>

        <p className="mt-1.5 text-[13px] leading-relaxed text-chocolate/60 line-clamp-2">{product.shortDescription}</p>

        {product.colors.length > 0 && (
          <div className="mt-4 flex items-center gap-2">
            {product.colors.map((entry, index) => (
              <button
                key={entry.id}
                type="button"
                title={entry.name}
                aria-label={`View ${product.name} in ${entry.name}`}
                onClick={() => setColorIndex(index)}
                className={`relative grid h-6 w-6 place-items-center rounded-full ring-1 transition-all duration-300 ${
                  index === colorIndex ? "ring-chocolate" : "ring-gingham/80 hover:ring-rose"
                }`}
                style={{ backgroundColor: entry.hex }}
              >
                {index === colorIndex && (
                  <Check
                    className="h-2.5 w-2.5"
                    strokeWidth={2.4}
                    style={{ color: entry.hex.toLowerCase() === "#4b2c20" ? "#FFFDF8" : "#4B2C20" }}
                  />
                )}
              </button>
            ))}
            <span className="ml-1 text-[10px] uppercase tracking-[0.14em] text-chocolate/50">{color?.name}</span>
          </div>
        )}

        <p
          className={`mt-3 text-[10px] uppercase tracking-[0.16em] ${
            colorStock === 0 ? "text-chocolate/45" : colorStock <= 8 ? "text-rose" : "text-sage"
          }`}
        >
          {availabilityLabel}
        </p>
      </div>
    </motion.article>
  );
}
