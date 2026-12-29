"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, ShieldCheck, Tag, Trash2, Truck, X } from "lucide-react";
import { useCart } from "@/components/providers/StoreProvider";
import { formatPrice } from "@/lib/format";
import { CottonSprig, HeartDivider } from "@/components/ui/Decor";

export default function CartClient() {
  const cart = useCart();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);

  const applyCode = async (event: React.FormEvent) => {
    event.preventDefault();
    setApplying(true);
    const result = await cart.applyDiscount(code);
    setMessage(result.message);
    if (result.ok) setCode("");
    setApplying(false);
  };

  if (!cart.ready) {
    return <div className="py-20 text-center text-sm text-chocolate/60">Opening your bag…</div>;
  }

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-gingham/60 bg-ivory px-6 py-16 text-center">
        <CottonSprig className="mx-auto h-32 w-20 opacity-70" />
        <h2 className="mt-5 font-serif text-3xl text-chocolate">Your bag is waiting</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-chocolate/65">
          Add a little sweetness — matching sets, soft baby basics and everyday tees.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/collections/new-arrivals" className="btn-primary">
            Shop New Arrivals
          </Link>
          <Link href="/collections/best-sellers" className="btn-outline">
            Best Sellers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-7 xl:col-span-8">
        <ul className="space-y-4">
          {cart.items.map((item) => (
            <motion.li
              key={item.key}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-4 rounded-lg border border-gingham/60 bg-ivory p-4 sm:gap-6 sm:p-5"
            >
              <Link
                href={`/products/${item.slug}`}
                className="relative h-[132px] w-[106px] shrink-0 overflow-hidden rounded-md bg-cream sm:h-[160px] sm:w-[128px]"
              >
                <Image src={item.image} alt={item.name} fill sizes="128px" className="object-cover" />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-serif text-xl leading-tight text-chocolate transition-colors hover:text-rose"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-chocolate/60">
                      <span
                        className="inline-block h-3 w-3 rounded-full ring-1 ring-gingham"
                        style={{ backgroundColor: item.colorHex }}
                      />
                      {item.color} · Size {item.size}
                    </p>
                    {item.personalization && (
                      <p className="mt-1.5 text-[12px] italic text-chocolate/60">
                        Personalization: “{item.personalization}”
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => cart.removeItem(item.key)}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-chocolate/40 transition-colors hover:bg-cream hover:text-rose"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                  <div className="flex items-center rounded-md border border-gingham">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => cart.updateQuantity(item.key, item.quantity - 1)}
                      className="grid h-10 w-10 place-items-center text-chocolate transition-colors hover:bg-cream"
                    >
                      <Minus className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </button>
                    <span className="w-8 text-center text-sm text-chocolate">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => cart.updateQuantity(item.key, item.quantity + 1)}
                      className="grid h-10 w-10 place-items-center text-chocolate transition-colors hover:bg-cream"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-xl text-chocolate">{formatPrice(item.priceCents * item.quantity)}</p>
                    <p className="text-[11px] text-chocolate/50">{formatPrice(item.priceCents)} each</p>
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/collections"
            className="text-[11px] uppercase tracking-[0.18em] text-chocolate/65 transition-colors hover:text-rose"
          >
            ← Continue shopping
          </Link>
          <button
            type="button"
            onClick={cart.clearCart}
            className="text-[11px] uppercase tracking-[0.18em] text-chocolate/50 transition-colors hover:text-rose"
          >
            Clear bag
          </button>
        </div>
      </div>

      <div className="lg:col-span-5 xl:col-span-4">
        <div className="sticky top-[12.5rem] rounded-lg border border-gingham/60 bg-ivory p-6">
          <h2 className="font-serif text-2xl text-chocolate">Order summary</h2>

          <form onSubmit={applyCode} className="mt-5">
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
            {message && <p className="mt-2 text-xs text-chocolate/70">{message}</p>}
            {cart.discount && (
              <p className="mt-2 flex items-center justify-between rounded border border-rose/40 bg-rose/10 px-3 py-2 text-xs text-chocolate">
                <span>
                  <span className="font-medium">{cart.discount.code}</span> — {cart.discount.description}
                </span>
                <button
                  type="button"
                  onClick={cart.removeDiscount}
                  className="text-chocolate/60 transition-colors hover:text-rose"
                  aria-label="Remove discount"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.8} />
                </button>
              </p>
            )}
          </form>

          <div className="mt-6 space-y-3">
            <p className="eyebrow text-chocolate/70">Shipping estimate</p>
            {[
              { id: "standard", label: "Standard · 3–5 business days", cents: 695 },
              { id: "express", label: "Express · 1–2 business days", cents: 1495 },
            ].map((method) => (
              <label
                key={method.id}
                className={`flex cursor-pointer items-center justify-between rounded-md border px-3 py-2.5 text-[12px] transition-colors ${
                  cart.shippingMethod === method.id
                    ? "border-chocolate bg-cream text-chocolate"
                    : "border-gingham text-chocolate/70 hover:border-rose"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="shipping-method"
                    checked={cart.shippingMethod === method.id}
                    onChange={() => cart.setShippingMethod(method.id)}
                    className="h-3.5 w-3.5 accent-chocolate"
                  />
                  {method.label}
                </span>
                <span>{formatPrice(method.cents)}</span>
              </label>
            ))}
            <p className="text-[11px] text-chocolate/50">Free standard shipping on orders over $75.</p>
          </div>

          <HeartDivider className="my-6" />

          <dl className="space-y-2.5 text-sm">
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
              <dt>Shipping</dt>
              <dd>{cart.shippingCents === 0 ? "Free" : formatPrice(cart.shippingCents)}</dd>
            </div>
            <div className="flex items-center justify-between border-t border-gingham/60 pt-3 font-serif text-2xl text-chocolate">
              <dt>Total</dt>
              <dd>{formatPrice(cart.totalCents)}</dd>
            </div>
          </dl>

          <Link href="/checkout" className="btn-primary mt-6 w-full !py-4">
            Checkout
          </Link>

          <ul className="mt-5 space-y-2 text-[11px] text-chocolate/60">
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-rose" strokeWidth={1.5} /> Secure checkout · SSL encrypted
            </li>
            <li className="flex items-center gap-2">
              <Truck className="h-3.5 w-3.5 text-rose" strokeWidth={1.5} /> Printed to order in 2–4 business days
            </li>
          </ul>
          <p className="mt-4 text-center text-[10px] uppercase tracking-[0.16em] text-chocolate/45">
            Shop Pay · Apple Pay · PayPal · Cards
          </p>
        </div>
      </div>
    </div>
  );
}
