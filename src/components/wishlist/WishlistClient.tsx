"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, X } from "lucide-react";
import { useWishlist } from "@/components/providers/StoreProvider";
import { formatPrice } from "@/lib/format";

export default function WishlistClient() {
  const wishlist = useWishlist();

  if (!wishlist.ready) {
    return <div className="py-20 text-center text-sm text-chocolate/60">Loading your favorites…</div>;
  }

  if (wishlist.items.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-gingham/60 bg-ivory px-6 py-16 text-center">
        <Heart className="mx-auto h-6 w-6 text-rose" strokeWidth={1.4} />
        <h2 className="mt-4 font-serif text-3xl text-chocolate">No favorites saved yet</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-chocolate/65">
          Tap the heart on any style to keep it here for later — your list stays on this device.
        </p>
        <Link href="/collections/new-arrivals" className="btn-primary mt-7">
          Browse New Arrivals
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {wishlist.items.map((item) => (
          <motion.article
            key={item.slug}
            layout
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="group relative overflow-hidden rounded-lg border border-gingham/50 bg-ivory"
          >
            <Link href={`/products/${item.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-cream">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(min-width: 1024px) 320px, 50vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
            </Link>
            <button
              type="button"
              aria-label={`Remove ${item.name} from wishlist`}
              onClick={() => wishlist.remove(item.slug)}
              className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 text-chocolate shadow-soft backdrop-blur transition-colors hover:bg-ivory hover:text-rose"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <Link
                  href={`/products/${item.slug}`}
                  className="font-serif text-[19px] leading-tight text-chocolate transition-colors hover:text-rose"
                >
                  {item.name}
                </Link>
                <div className="shrink-0 text-right">
                  <p className="font-serif text-lg text-chocolate">{formatPrice(item.priceCents)}</p>
                  {item.compareAtCents && item.compareAtCents > item.priceCents && (
                    <p className="text-[11px] text-chocolate/45 line-through">{formatPrice(item.compareAtCents)}</p>
                  )}
                </div>
              </div>
              <Link
                href={`/products/${item.slug}`}
                className="mt-4 flex w-full items-center justify-center rounded-md border border-chocolate/30 px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] text-chocolate transition-colors hover:border-chocolate hover:bg-chocolate hover:text-cream"
              >
                Choose options
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
