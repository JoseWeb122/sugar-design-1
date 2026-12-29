"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Heart, Minus, Plus, Ruler, ShieldCheck, Truck, X } from "lucide-react";
import type { CatalogProduct } from "@/lib/catalog";
import { formatPrice, sizeKind } from "@/lib/format";
import { useCart, useToast, useWishlist } from "@/components/providers/StoreProvider";

const SIZE_CHARTS: Record<string, { title: string; columns: string[]; rows: string[][] }> = {
  baby: {
    title: "Baby sizing (0–24 months)",
    columns: ["Size", "Weight", "Height", "Age"],
    rows: [
      ["0-3M", "7–12 lb", "20–23 in", "0–3 months"],
      ["3-6M", "12–17 lb", "23–26 in", "3–6 months"],
      ["6-12M", "17–22 lb", "26–29 in", "6–12 months"],
      ["12-18M", "22–26 lb", "29–32 in", "12–18 months"],
      ["18-24M", "26–30 lb", "32–35 in", "18–24 months"],
    ],
  },
  kids: {
    title: "Children's sizing (2T–8)",
    columns: ["Size", "Height", "Chest", "Waist"],
    rows: [
      ["2T", "33–35 in", "20.5 in", "20 in"],
      ["3T", "36–38 in", "21 in", "20.5 in"],
      ["4T", "39–41 in", "22 in", "21 in"],
      ["5/6", "42–46 in", "23.5 in", "21.5 in"],
      ["7/8", "47–51 in", "25 in", "22.5 in"],
    ],
  },
  adult: {
    title: "Adult unisex sizing",
    columns: ["Size", "Chest", "Body length", "Sleeve"],
    rows: [
      ["S", "34–37 in", "27 in", "8 in"],
      ["M", "38–41 in", "28 in", "8.25 in"],
      ["L", "42–45 in", "29 in", "8.5 in"],
      ["XL", "46–49 in", "30 in", "8.75 in"],
      ["2XL", "50–53 in", "31 in", "9 in"],
      ["3XL", "54–57 in", "32 in", "9.25 in"],
    ],
  },
};

export default function ProductDetail({ product }: { product: CatalogProduct }) {
  const cart = useCart();
  const wishlist = useWishlist();
  const { toast } = useToast();
  const router = useRouter();

  const [colorId, setColorId] = useState<number>(product.colors[0]?.id ?? 0);
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [personalization, setPersonalization] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [chartOpen, setChartOpen] = useState(false);

  const color = product.colors.find((entry) => entry.id === colorId) ?? product.colors[0];
  const salePrice =
    product.compareAtCents && product.compareAtCents > product.priceCents ? product.compareAtCents : null;

  const gallery = useMemo(() => {
    const colorSpecific = product.images
      .filter((image) => image.colorId === color?.id)
      .map((image) => ({ url: image.url, alt: image.alt ?? product.name }));
    const shared = product.images
      .filter((image) => image.colorId === null)
      .map((image) => ({ url: image.url, alt: image.alt ?? product.name }));
    const list = color ? [{ url: color.image, alt: `${product.name} in ${color.name}` }, ...colorSpecific, ...shared] : shared;
    return list.filter((image, index, array) => array.findIndex((entry) => entry.url === image.url) === index);
  }, [color, product]);

  useEffect(() => {
    setActiveImage(0);
    setSize(null);
  }, [colorId]);

  const variants = useMemo(
    () => product.variants.filter((variant) => variant.colorId === color?.id),
    [product.variants, color?.id],
  );

  const youthSizes = variants.filter((variant) => sizeKind(variant.size) === "youth");
  const adultSizes = variants.filter((variant) => sizeKind(variant.size) === "adult");

  const selectedVariant = variants.find((variant) => variant.size === size) ?? null;
  const totalStock = variants.reduce((sum, variant) => sum + Math.max(0, variant.inventory), 0);
  const isWishlisted = wishlist.has(product.slug);

  const buildLine = () => {
    if (!color || !selectedVariant) return null;
    return {
      productId: product.id,
      variantId: selectedVariant.id,
      slug: product.slug,
      name: product.name,
      color: color.name,
      colorHex: color.hex,
      size: selectedVariant.size,
      priceCents: product.priceCents,
      compareAtCents: product.compareAtCents,
      image: color.image,
      personalization: product.personalization && personalization.trim() ? personalization.trim() : null,
    };
  };

  const addToBag = (redirect = false) => {
    const line = buildLine();
    if (!line) {
      toast("Please choose a size first", "error");
      return;
    }
    if (selectedVariant && selectedVariant.inventory < quantity) {
      toast(`Only ${selectedVariant.inventory} left in that size`, "error");
      return;
    }
    cart.addItem(line, quantity);
    if (redirect) {
      cart.closeCart();
      router.push("/checkout");
    } else {
      toast(`${product.name} (${selectedVariant?.size}) added to your bag`);
    }
  };

  const chartFor = product.sizeType === "family" ? ["kids", "adult"] : [product.sizeType];
  const remaining = selectedVariant ? selectedVariant.inventory : totalStock;

  const renderSizes = (group: typeof variants, label: string) => {
    if (!group.length) return null;
    return (
      <div>
        <p className="text-[10px] uppercase tracking-[0.18em] text-chocolate/45">{label}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {group.map((variant) => {
            const soldOut = variant.inventory <= 0;
            const active = size === variant.size;
            return (
              <button
                key={variant.id}
                type="button"
                disabled={soldOut}
                onClick={() => setSize(variant.size)}
                className={`relative min-w-[54px] rounded-md border px-3.5 py-2.5 text-xs tracking-[0.08em] transition-all duration-300 ${
                  active
                    ? "border-chocolate bg-chocolate text-cream"
                    : soldOut
                      ? "cursor-not-allowed border-gingham/50 bg-cream/60 text-chocolate/30 line-through"
                      : "border-gingham bg-ivory text-chocolate hover:border-chocolate"
                }`}
              >
                {variant.size}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Gallery */}
      <div className="lg:sticky lg:top-[12.5rem] lg:self-start">
        <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-cream">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${colorId}-${activeImage}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              {gallery[activeImage] && (
                <Image
                  src={gallery[activeImage].url}
                  alt={gallery[activeImage].alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.08]"
                />
              )}
            </motion.div>
          </AnimatePresence>

          {product.badge && (
            <span className="absolute left-4 top-4 rounded-sm bg-rose px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-cream">
              {product.badge}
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
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-ivory/90 text-chocolate shadow-soft backdrop-blur transition-colors hover:bg-ivory"
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? "fill-rose text-rose" : "text-chocolate/70"}`} strokeWidth={1.5} />
          </button>
        </div>

        {gallery.length > 1 && (
          <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
            {gallery.map((image, index) => (
              <button
                key={image.url}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`View image ${index + 1}`}
                className={`relative aspect-square overflow-hidden rounded-md border transition-all duration-300 ${
                  index === activeImage ? "border-chocolate" : "border-gingham/50 hover:border-rose"
                }`}
              >
                <Image src={image.url} alt={image.alt} fill sizes="120px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Purchase panel */}
      <div>
        <p className="eyebrow text-rose">
          {product.collection ? product.collection.name : "Sugar & Cotton Co."}
        </p>
        <h1 className="mt-2 font-serif text-4xl leading-tight text-chocolate sm:text-[2.75rem]">{product.name}</h1>

        <div className="mt-4 flex items-end gap-3">
          <p className="font-serif text-3xl text-chocolate">{formatPrice(product.priceCents)}</p>
          {salePrice && (
            <>
              <p className="text-base text-chocolate/45 line-through">{formatPrice(salePrice)}</p>
              <p className="rounded-sm bg-rose/15 px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-rose">
                Save {Math.round(((salePrice - product.priceCents) / salePrice) * 100)}%
              </p>
            </>
          )}
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-chocolate/75">{product.shortDescription}</p>

        <div className="mt-8">
          <div className="flex items-center justify-between">
            <p className="eyebrow text-chocolate/70">
              Color: <span className="text-chocolate">{color?.name}</span>
            </p>
            {totalStock > 0 ? (
              <p className="text-[10px] uppercase tracking-[0.16em] text-sage">
                {totalStock <= 10 ? `Low stock · ${totalStock} left` : "Ready to ship"}
              </p>
            ) : (
              <p className="text-[10px] uppercase tracking-[0.16em] text-chocolate/45">Sold out</p>
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {product.colors.map((entry) => (
              <button
                key={entry.id}
                type="button"
                title={entry.name}
                aria-label={`Select ${entry.name}`}
                onClick={() => setColorId(entry.id)}
                className={`relative grid h-10 w-10 place-items-center rounded-full ring-1 transition-all duration-300 ${
                  entry.id === colorId ? "ring-2 ring-chocolate" : "ring-gingham hover:ring-rose"
                }`}
                style={{ backgroundColor: entry.hex }}
              >
                {entry.id === colorId && (
                  <Check
                    className="h-4 w-4"
                    strokeWidth={2.2}
                    style={{ color: entry.hex.toLowerCase() === "#4b2c20" ? "#FFFDF8" : "#4B2C20" }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <div className="flex items-center justify-between">
            <p className="eyebrow text-chocolate/70">Select size</p>
            <button
              type="button"
              onClick={() => setChartOpen(true)}
              className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-rose transition-colors hover:text-chocolate"
            >
              <Ruler className="h-3.5 w-3.5" strokeWidth={1.5} /> Size chart
            </button>
          </div>
          <div className="mt-3 space-y-4">
            {youthSizes.length > 0 && renderSizes(youthSizes, adultSizes.length ? "Children's sizes" : "Available sizes")}
            {adultSizes.length > 0 && renderSizes(adultSizes, youthSizes.length ? "Adult sizes" : "Available sizes")}
          </div>
          {size && (
            <p className="mt-3 text-xs text-chocolate/60">
              {selectedVariant && selectedVariant.inventory > 0
                ? `${selectedVariant.inventory} in stock in ${color?.name} / ${size}`
                : `Sold out in ${color?.name} / ${size}`}
            </p>
          )}
        </div>

        {product.personalization && (
          <div className="mt-7 rounded-md border border-gingham/70 bg-ivory p-4">
            <label htmlFor="personalization" className="eyebrow text-chocolate/70">
              Personalize it <span className="text-rose">· complimentary</span>
            </label>
            <input
              id="personalization"
              value={personalization}
              onChange={(event) => setPersonalization(event.target.value.slice(0, 24))}
              placeholder="e.g. Est. 2026 or a name"
              className="field-input mt-2 focus:field-input-focus"
            />
            <p className="mt-2 text-[11px] text-chocolate/55">
              Hand-lettered in our studio. Adds 1–2 business days to processing.
            </p>
          </div>
        )}

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center justify-between rounded-md border border-gingham sm:justify-start">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              className="grid h-12 w-12 place-items-center text-chocolate transition-colors hover:bg-ivory"
            >
              <Minus className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <span className="w-10 text-center text-sm text-chocolate">{quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((value) => Math.min(30, value + 1))}
              className="grid h-12 w-12 place-items-center text-chocolate transition-colors hover:bg-ivory"
            >
              <Plus className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => addToBag(false)}
            disabled={remaining <= 0}
            className="btn-primary flex-1 !py-4 disabled:cursor-not-allowed disabled:bg-chocolate/30"
          >
            {remaining <= 0 ? "Sold out" : "Add to Bag"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => addToBag(true)}
          disabled={remaining <= 0}
          className="btn-outline mt-3 w-full !py-4 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Buy Now
        </button>

        <div className="mt-6 grid gap-2.5 text-[12px] text-chocolate/70 sm:grid-cols-2">
          <p className="flex items-start gap-2">
            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-rose" strokeWidth={1.5} />
            {product.processingTime ?? "Ships in 2–4 business days"} · Free shipping over $75
          </p>
          <p className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-rose" strokeWidth={1.5} />
            Easy 30-day returns &amp; exchanges
          </p>
        </div>

        <div className="mt-9 divide-y divide-gingham/60 border-y border-gingham/60">
          <details className="group py-4" open>
            <summary className="flex cursor-pointer items-center justify-between font-serif text-lg text-chocolate">
              Details
              <Plus className="h-4 w-4 text-rose transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} />
            </summary>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-chocolate/75">
              <p>{product.description}</p>
              <ul className="space-y-1.5 pl-4 text-[13px] text-chocolate/70">
                <li className="list-disc">Color shown: {color?.name}</li>
                <li className="list-disc">Unisex, relaxed fit with a slightly longer body</li>
                <li className="list-disc">
                  {product.sizeType === "family"
                    ? "One design across children's and adult sizes"
                    : `Sizing: ${product.sizeType === "adult" ? "adult unisex" : product.sizeType === "baby" ? "baby 0–24 months" : "children 2T–8"}`}
                </li>
                <li className="list-disc">Occasion: {product.occasion}</li>
              </ul>
            </div>
          </details>
          <details className="group py-4">
            <summary className="flex cursor-pointer items-center justify-between font-serif text-lg text-chocolate">
              Material &amp; care
              <Plus className="h-4 w-4 text-rose transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} />
            </summary>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-chocolate/75">
              <p>{product.material}</p>
              <p>{product.care}</p>
            </div>
          </details>
          <details className="group py-4">
            <summary className="flex cursor-pointer items-center justify-between font-serif text-lg text-chocolate">
              Processing &amp; shipping
              <Plus className="h-4 w-4 text-rose transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} />
            </summary>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-chocolate/75">
              <p>
                Each piece is printed to order in our Arkansas studio, so please allow {product.processingTime?.toLowerCase() ?? "2–4 business days"}{" "}
                before your order ships.
              </p>
              <p>
                Standard shipping arrives in 3–5 business days ($6.95, free over $75). Express shipping arrives in 1–2
                business days ($14.95).
              </p>
            </div>
          </details>
        </div>
      </div>

      {/* Size chart modal */}
      <AnimatePresence>
        {chartOpen && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-espresso/55 backdrop-blur-sm"
              onClick={() => setChartOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-ivory p-6 shadow-boutique sm:p-8"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="eyebrow text-rose">Size guide</p>
                  <h2 className="mt-1 font-serif text-2xl text-chocolate">Find the sweet spot</h2>
                </div>
                <button
                  type="button"
                  aria-label="Close size chart"
                  onClick={() => setChartOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full text-chocolate transition-colors hover:bg-cream"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>

              <div className="mt-6 space-y-8">
                {chartFor.map((key) => {
                  const chart = SIZE_CHARTS[key];
                  if (!chart) return null;
                  return (
                    <div key={key}>
                      <h3 className="font-serif text-lg text-chocolate">{chart.title}</h3>
                      <div className="mt-3 overflow-x-auto">
                        <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                          <thead>
                            <tr className="border-b border-gingham">
                              {chart.columns.map((column) => (
                                <th
                                  key={column}
                                  className="py-2 pr-4 text-[10px] font-medium uppercase tracking-[0.16em] text-chocolate/60"
                                >
                                  {column}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {chart.rows.map((row) => (
                              <tr key={row[0]} className="border-b border-gingham/40 last:border-0">
                                {row.map((cell, index) => (
                                  <td
                                    key={`${row[0]}-${index}`}
                                    className={`py-2.5 pr-4 ${index === 0 ? "font-medium text-chocolate" : "text-chocolate/70"}`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-6 rounded-md border border-gingham/70 bg-cream p-4 text-[12px] leading-relaxed text-chocolate/70">
                Between sizes? Our cotton tees are pre-washed and will not shrink noticeably — size up for a roomier
                fit, or down for a more tailored look. Still unsure? Email{" "}
                <span className="text-chocolate">hello@sugarandcottonco.com</span> and we will help you choose.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
