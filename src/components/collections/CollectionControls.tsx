"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { HeartMotif } from "@/components/ui/Decor";

export type Facets = {
  sizes: string[];
  colors: { name: string; hex: string }[];
  occasions: string[];
  priceRange: { min: number; max: number };
  categories: { slug: string; name: string }[];
};

const PRICE_BANDS = [
  { label: "Under $30", min: "", max: "30" },
  { label: "$30 – $50", min: "30", max: "50" },
  { label: "Over $50", min: "50", max: "" },
];

function useFilterNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const update = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value === null || value === "") next.delete(key);
      else next.set(key, value);
    }
    const query = next.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return { params, update, pathname, router };
}

function FilterPanel({ facets }: { facets: Facets }) {
  const { params, update } = useFilterNavigation();
  const { pathname } = useFilterNavigation();
  const sortParam = params.get("sort");
  const currentSize = params.get("size");
  const currentColor = params.get("color");
  const currentOccasion = params.get("occasion");
  const minPrice = params.get("minPrice");
  const maxPrice = params.get("maxPrice");

  const groupClass = "border-b border-gingham/60 py-5 first:pt-0 last:border-0";

  return (
    <div>
      <div className={groupClass}>
        <h3 className="eyebrow text-chocolate">Category</h3>
        <div className="mt-3 space-y-1">
          {facets.categories.map((category) => {
            const active = pathname === `/collections/${category.slug}`;
            return (
              <Link
                key={category.slug}
                href={`/collections/${category.slug}${sortParam ? `?sort=${sortParam}` : ""}`}
                className={`block rounded border px-3 py-2 text-[12px] transition-all duration-300 ${
                  active
                    ? "border-chocolate bg-cream text-chocolate"
                    : "border-transparent text-chocolate/75 hover:bg-cream hover:text-chocolate"
                }`}
              >
                {category.name}
              </Link>
            );
          })}
        </div>
      </div>

      <div className={groupClass}>
        <h3 className="eyebrow text-chocolate">Size</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {facets.sizes.map((size) => {
            const active = currentSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => update({ size: active ? null : size })}
                className={`rounded border px-3 py-1.5 text-[11px] tracking-[0.08em] transition-all duration-300 ${
                  active
                    ? "border-chocolate bg-chocolate text-cream"
                    : "border-gingham bg-ivory text-chocolate/80 hover:border-chocolate"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div className={groupClass}>
        <h3 className="eyebrow text-chocolate">Color</h3>
        <div className="mt-3 space-y-2">
          {facets.colors.map((color) => {
            const active = currentColor === color.name;
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => update({ color: active ? null : color.name })}
                className={`flex w-full items-center gap-3 rounded border px-3 py-2 text-left text-[12px] transition-all duration-300 ${
                  active ? "border-chocolate bg-cream text-chocolate" : "border-transparent text-chocolate/75 hover:bg-cream"
                }`}
              >
                <span
                  className="h-5 w-5 shrink-0 rounded-full ring-1 ring-gingham"
                  style={{ backgroundColor: color.hex }}
                />
                {color.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className={groupClass}>
        <h3 className="eyebrow text-chocolate">Price</h3>
        <div className="mt-3 space-y-2">
          {PRICE_BANDS.map((band) => {
            const active = (minPrice ?? "") === band.min && (maxPrice ?? "") === band.max;
            return (
              <button
                key={band.label}
                type="button"
                onClick={() =>
                  update(active ? { minPrice: null, maxPrice: null } : { minPrice: band.min || null, maxPrice: band.max || null })
                }
                className={`flex w-full items-center gap-3 rounded border px-3 py-2 text-left text-[12px] transition-all duration-300 ${
                  active ? "border-chocolate bg-cream text-chocolate" : "border-transparent text-chocolate/75 hover:bg-cream"
                }`}
              >
                <span
                  className={`grid h-4 w-4 place-items-center rounded-sm border ${
                    active ? "border-chocolate bg-chocolate" : "border-gingham"
                  }`}
                >
                  {active && <HeartMotif className="h-2 w-2" />}
                </span>
                {band.label}
              </button>
            );
          })}
        </div>
      </div>

      {facets.occasions.length > 0 && (
        <div className={groupClass}>
          <h3 className="eyebrow text-chocolate">Occasion</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {facets.occasions.map((occasion) => {
              const active = currentOccasion === occasion;
              return (
                <button
                  key={occasion}
                  type="button"
                  onClick={() => update({ occasion: active ? null : occasion })}
                  className={`rounded-full border px-3 py-1.5 text-[11px] transition-all duration-300 ${
                    active
                      ? "border-rose bg-rose text-cream"
                      : "border-gingham bg-ivory text-chocolate/80 hover:border-rose"
                  }`}
                >
                  {occasion}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function CollectionSort({ sortOptions }: { sortOptions: { value: string; label: string }[] }) {
  const { params, update } = useFilterNavigation();
  const current = params.get("sort") ?? "featured";

  return (
    <label className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-chocolate/60">
      <span className="hidden sm:inline">Sort</span>
      <select
        value={current}
        onChange={(event) => update({ sort: event.target.value === "featured" ? null : event.target.value })}
        className="rounded-md border border-gingham bg-ivory px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-chocolate outline-none transition-colors focus:border-rose"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function CollectionToolbar({
  count,
  facets,
  sortOptions,
}: {
  count: number;
  facets: Facets;
  sortOptions: { value: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const { params, update, pathname, router } = useFilterNavigation();

  const activeChips = [
    params.get("size") && { label: `Size: ${params.get("size")}`, key: "size" },
    params.get("color") && { label: `Color: ${params.get("color")}`, key: "color" },
    params.get("occasion") && { label: `Occasion: ${params.get("occasion")}`, key: "occasion" },
    (params.get("minPrice") || params.get("maxPrice")) && {
      label: `Price: ${params.get("minPrice") ? `$${params.get("minPrice")}` : "$0"} – ${
        params.get("maxPrice") ? `$${params.get("maxPrice")}` : "any"
      }`,
      key: "price",
    },
  ].filter(Boolean) as { label: string; key: string }[];

  const clearAll = () => {
    const next = new URLSearchParams();
    const sort = params.get("sort");
    if (sort) next.set("sort", sort);
    router.push(next.toString() ? `${pathname}?${next.toString()}` : pathname, { scroll: false });
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-gingham/60 py-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-md border border-gingham bg-ivory px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] text-chocolate transition-colors hover:border-chocolate lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} /> Filters
          </button>
          <p className="text-[11px] uppercase tracking-[0.16em] text-chocolate/60">
            {count} {count === 1 ? "style" : "styles"}
          </p>
        </div>
        <CollectionSort sortOptions={sortOptions} />
      </div>

      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-4">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() =>
                update(
                  chip.key === "price"
                    ? { minPrice: null, maxPrice: null }
                    : { [chip.key]: null },
                )
              }
              className="flex items-center gap-2 rounded-full border border-rose/50 bg-rose/10 px-3 py-1.5 text-[11px] text-chocolate transition-colors hover:border-rose"
            >
              {chip.label}
              <X className="h-3 w-3" strokeWidth={1.8} />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="text-[11px] uppercase tracking-[0.14em] text-chocolate/50 underline transition-colors hover:text-rose"
          >
            Clear all
          </button>
        </div>
      )}

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[85] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-espresso/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-2xl bg-cream"
            >
              <div className="flex items-center justify-between border-b border-gingham/60 px-5 py-4">
                <h2 className="font-serif text-2xl text-chocolate">Refine your selection</h2>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full text-chocolate transition-colors hover:bg-ivory"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-4">
                <FilterPanel facets={facets} />
              </div>
              <div className="border-t border-gingham/60 bg-ivory px-5 py-4">
                <button type="button" onClick={() => setOpen(false)} className="btn-primary w-full">
                  Show {count} {count === 1 ? "style" : "styles"}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function CollectionFilters({ facets }: { facets: Facets }) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-[12.5rem] rounded-lg border border-gingham/60 bg-ivory p-6">
        <h2 className="font-serif text-2xl text-chocolate">Shop by</h2>
        <p className="mt-1 text-[12px] text-chocolate/55">Narrow the collection to your favorites.</p>
        <div className="mt-5">
          <FilterPanel facets={facets} />
        </div>
      </div>
    </aside>
  );
}
