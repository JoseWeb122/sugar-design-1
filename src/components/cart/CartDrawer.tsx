"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Tag, X } from "lucide-react";
import { useCart } from "@/components/providers/StoreProvider";
import { formatPrice } from "@/lib/format";
import { CottonSprig, HeartDivider } from "@/components/ui/Decor";

const ease = [0.22, 1, 0.36, 1] as const;
const FREE_SHIPPING = 7500;

export default function CartDrawer() {
  const cart = useCart();
  const [code, setCode] = useState("");
  const [codeMessage, setCodeMessage] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);

  const remaining = Math.max(0, FREE_SHIPPING - (cart.subtotalCents - cart.discountCents));
  const progress = Math.min(100, Math.round(((cart.subtotalCents - cart.discountCents) / FREE_SHIPPING) * 100));

  const handleApply = async (event: React.FormEvent) => {
    event.preventDefault();
    setApplying(true);
    const result = await cart.applyDiscount(code);
    setCodeMessage(result.message);
    if (result.ok) setCode("");
    setApplying(false);
  };

  return (
    <AnimatePresence>
      {cart.isOpen && (
        <div className="fixed inset-0 z-[85]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-espresso/50 backdrop-blur-sm"
            onClick={cart.closeCart}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream shadow-boutique"
            aria-label="Shopping bag"
          >
            <div className="flex items-center justify-between border-b border-gingham/60 bg-ivory px-5 py-4">
              <div>
                <p className="eyebrow text-rose">Your bag</p>
                <h2 className="mt-0.5 font-serif text-2xl text-chocolate">
                  {cart.count === 0 ? "Sweet & empty" : `${cart.count} ${cart.count === 1 ? "item" : "items"}`}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close bag"
                onClick={cart.closeCart}
                className="grid h-10 w-10 place-items-center rounded-full text-chocolate transition-colors hover:bg-cream"
              >
                <X className="h-5 w-5" strokeWidth={1.4} />
              </button>
            </div>

            {cart.items.length > 0 && (
              <div className="border-b border-gingham/60 bg-ivory px-5 py-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-chocolate/70">
                  {remaining === 0 ? (
                    <span className="text-rose">You&apos;ve unlocked free shipping</span>
                  ) : (
                    <>
                      You&apos;re <span className="text-chocolate">{formatPrice(remaining)}</span> away from free shipping
                    </>
                  )}
                </p>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-gingham/50">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.7, ease }}
                    className="h-full rounded-full bg-rose"
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <CottonSprig className="h-32 w-20 opacity-70" />
                  <p className="mt-4 font-serif text-2xl text-chocolate">Your bag is waiting</p>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-chocolate/65">
                    Add a little sweetness — matching sets, soft baby basics and everyday tees.
                  </p>
                  <Link href="/collections/new-arrivals" onClick={cart.closeCart} className="btn-primary mt-6">
                    Shop New Arrivals
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {cart.items.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className="flex gap-3.5 rounded-md border border-gingham/50 bg-ivory p-3"
                      >
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={cart.closeCart}
                          className="relative h-[102px] w-[82px] shrink-0 overflow-hidden rounded-sm bg-cream"
                        >
                          <Image src={item.image} alt={item.name} fill sizes="82px" className="object-cover" />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/products/${item.slug}`}
                              onClick={cart.closeCart}
                              className="font-serif text-[17px] leading-snug text-chocolate hover:text-rose"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              aria-label={`Remove ${item.name}`}
                              onClick={() => cart.removeItem(item.key)}
                              className="shrink-0 text-chocolate/40 transition-colors hover:text-rose"
                            >
                              <X className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="mt-1 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-chocolate/60">
                            <span
                              className="inline-block h-2.5 w-2.5 rounded-full ring-1 ring-gingham"
                              style={{ backgroundColor: item.colorHex }}
                            />
                            {item.color} · {item.size}
                          </p>
                          {item.personalization && (
                            <p className="mt-1 text-[11px] italic text-chocolate/60">“{item.personalization}”</p>
                          )}
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center rounded-md border border-gingham">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() => cart.updateQuantity(item.key, item.quantity - 1)}
                                className="grid h-8 w-8 place-items-center text-chocolate transition-colors hover:bg-cream"
                              >
                                <Minus className="h-3 w-3" strokeWidth={1.8} />
                              </button>
                              <span className="w-7 text-center text-sm text-chocolate">{item.quantity}</span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() => cart.updateQuantity(item.key, item.quantity + 1)}
                                className="grid h-8 w-8 place-items-center text-chocolate transition-colors hover:bg-cream"
                              >
                                <Plus className="h-3 w-3" strokeWidth={1.8} />
                              </button>
                            </div>
                            <p className="font-serif text-lg text-chocolate">
                              {formatPrice(item.priceCents * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}

              {cart.items.length > 0 && (
                <div className="mt-6">
                  <HeartDivider />
                  <form onSubmit={handleApply} className="mt-4">
                    <label className="eyebrow flex items-center gap-2 text-chocolate/70">
                      <Tag className="h-3.5 w-3.5 text-rose" strokeWidth={1.5} /> Discount code
                    </label>
                    <div className="mt-2 flex gap-2">
                      <input
                        value={code}
                        onChange={(event) => setCode(event.target.value)}
                        placeholder="SWEET10"
                        className="field-input flex-1 uppercase focus:field-input-focus"
                      />
                      <button type="submit" disabled={applying} className="btn-primary !px-5 !py-3 !text-[10px]">
                        {applying ? "…" : "Apply"}
                      </button>
                    </div>
                    {codeMessage && <p className="mt-2 text-xs text-chocolate/70">{codeMessage}</p>}
                    {cart.discount && (
                      <p className="mt-2 flex items-center justify-between rounded border border-rose/40 bg-rose/10 px-3 py-2 text-xs text-chocolate">
                        <span>
                          <span className="font-medium">{cart.discount.code}</span> — {cart.discount.description}
                        </span>
                        <button
                          type="button"
                          onClick={cart.removeDiscount}
                          className="text-chocolate/60 underline hover:text-rose"
                        >
                          remove
                        </button>
                      </p>
                    )}
                    <p className="mt-2 text-[11px] text-chocolate/50">
                      Try SWEET10 for 10% off, or COTTON15 for 15% off orders over $75.
                    </p>
                  </form>
                </div>
              )}
            </div>

            {cart.items.length > 0 && (
              <div className="border-t border-gingham/60 bg-ivory px-5 py-4">
                <dl className="space-y-2 text-sm">
                  <div className="flex items-center justify-between text-chocolate/75">
                    <dt>Subtotal</dt>
                    <dd>{formatPrice(cart.subtotalCents)}</dd>
                  </div>
                  {cart.discountCents > 0 && (
                    <div className="flex items-center justify-between text-rose">
                      <dt>Discount ({cart.discount?.code})</dt>
                      <dd>−{formatPrice(cart.discountCents)}</dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-chocolate/75">
                    <dt>Shipping estimate</dt>
                    <dd>{cart.shippingCents === 0 ? "Free" : formatPrice(cart.shippingCents)}</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-gingham/60 pt-2 font-serif text-xl text-chocolate">
                    <dt>Total</dt>
                    <dd>{formatPrice(cart.totalCents)}</dd>
                  </div>
                </dl>
                <Link href="/checkout" onClick={cart.closeCart} className="btn-primary mt-4 w-full">
                  Checkout
                </Link>
                <Link
                  href="/cart"
                  onClick={cart.closeCart}
                  className="mt-2 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.18em] text-chocolate/70 transition-colors hover:text-rose"
                >
                  <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} /> View full bag
                </Link>
                <p className="mt-3 text-center text-[10px] uppercase tracking-[0.16em] text-chocolate/45">
                  Shop Pay · Apple Pay · PayPal · Cards
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
