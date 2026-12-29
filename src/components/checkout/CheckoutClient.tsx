"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, ShieldCheck } from "lucide-react";
import { useCart } from "@/components/providers/StoreProvider";
import { formatPrice } from "@/lib/format";
import { HeartDivider } from "@/components/ui/Decor";

const PAYMENT_OPTIONS = [
  { id: "shop_pay", label: "Shop Pay", hint: "One-tap checkout with saved details" },
  { id: "apple_pay", label: "Apple Pay", hint: "Available on Safari and iOS" },
  { id: "paypal", label: "PayPal", hint: "Pay with your PayPal balance or card" },
  { id: "card", label: "Credit or debit card", hint: "Visa, Mastercard, Amex, Discover" },
];

export default function CheckoutClient() {
  const cart = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [payment, setPayment] = useState("shop_pay");
  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
    phone: "",
    note: "",
  });

  const setField = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  if (!cart.ready) {
    return <div className="py-20 text-center text-sm text-chocolate/60">Loading checkout…</div>;
  }

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-lg border border-gingham/60 bg-ivory px-6 py-16 text-center">
        <h2 className="font-serif text-3xl text-chocolate">Your bag is empty</h2>
        <p className="mt-3 text-sm leading-relaxed text-chocolate/65">
          Add a few favorites and come back — we will keep your place.
        </p>
        <Link href="/collections/new-arrivals" className="btn-primary mt-7">
          Shop New Arrivals
        </Link>
      </div>
    );
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          customerName: `${form.firstName} ${form.lastName}`.trim(),
          phone: form.phone,
          shippingAddress: {
            address1: form.address1,
            address2: form.address2,
            city: form.city,
            state: form.state,
            postalCode: form.postalCode,
            country: form.country,
          },
          shippingMethod: cart.shippingMethod,
          paymentMethod: payment,
          discountCode: cart.discount?.code ?? null,
          note: form.note,
          items: cart.items.map((item) => ({
            productId: item.productId,
            variantId: item.variantId,
            name: item.name,
            color: item.color,
            size: item.size,
            unitPriceCents: item.priceCents,
            quantity: item.quantity,
            image: item.image,
            personalization: item.personalization,
          })),
        }),
      });
      const data = (await response.json()) as { ok: boolean; orderNumber?: string; message?: string };
      if (!data.ok || !data.orderNumber) {
        setError(data.message ?? "We could not place your order. Please try again.");
        setSubmitting(false);
        return;
      }
      cart.clearCart();
      router.push(`/checkout/success?order=${data.orderNumber}`);
    } catch {
      setError("We could not reach the checkout service. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-7 xl:col-span-8">
        <div className="rounded-lg border border-gingham/60 bg-ivory p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-chocolate">Contact</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="sm:col-span-2">
              <span className="eyebrow text-chocolate/70">Email address</span>
              <input
                required
                type="email"
                value={form.email}
                onChange={(event) => setField("email", event.target.value)}
                className="field-input mt-2 focus:field-input-focus"
                placeholder="you@email.com"
              />
            </label>
            <label>
              <span className="eyebrow text-chocolate/70">First name</span>
              <input
                required
                value={form.firstName}
                onChange={(event) => setField("firstName", event.target.value)}
                className="field-input mt-2 focus:field-input-focus"
              />
            </label>
            <label>
              <span className="eyebrow text-chocolate/70">Last name</span>
              <input
                required
                value={form.lastName}
                onChange={(event) => setField("lastName", event.target.value)}
                className="field-input mt-2 focus:field-input-focus"
              />
            </label>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-gingham/60 bg-ivory p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-chocolate">Shipping address</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="sm:col-span-2">
              <span className="eyebrow text-chocolate/70">Street address</span>
              <input
                required
                value={form.address1}
                onChange={(event) => setField("address1", event.target.value)}
                className="field-input mt-2 focus:field-input-focus"
              />
            </label>
            <label className="sm:col-span-2">
              <span className="eyebrow text-chocolate/70">Apartment, suite (optional)</span>
              <input
                value={form.address2}
                onChange={(event) => setField("address2", event.target.value)}
                className="field-input mt-2 focus:field-input-focus"
              />
            </label>
            <label>
              <span className="eyebrow text-chocolate/70">City</span>
              <input
                required
                value={form.city}
                onChange={(event) => setField("city", event.target.value)}
                className="field-input mt-2 focus:field-input-focus"
              />
            </label>
            <label>
              <span className="eyebrow text-chocolate/70">State</span>
              <input
                required
                value={form.state}
                onChange={(event) => setField("state", event.target.value)}
                className="field-input mt-2 focus:field-input-focus"
              />
            </label>
            <label>
              <span className="eyebrow text-chocolate/70">ZIP code</span>
              <input
                required
                value={form.postalCode}
                onChange={(event) => setField("postalCode", event.target.value)}
                className="field-input mt-2 focus:field-input-focus"
              />
            </label>
            <label>
              <span className="eyebrow text-chocolate/70">Country</span>
              <input
                value={form.country}
                onChange={(event) => setField("country", event.target.value)}
                className="field-input mt-2 focus:field-input-focus"
              />
            </label>
            <label className="sm:col-span-2">
              <span className="eyebrow text-chocolate/70">Phone (optional, for delivery updates)</span>
              <input
                value={form.phone}
                onChange={(event) => setField("phone", event.target.value)}
                className="field-input mt-2 focus:field-input-focus"
              />
            </label>
            <label className="sm:col-span-2">
              <span className="eyebrow text-chocolate/70">Notes for our studio (optional)</span>
              <textarea
                rows={3}
                value={form.note}
                onChange={(event) => setField("note", event.target.value)}
                className="field-input mt-2 focus:field-input-focus"
                placeholder="Gift note, personalization details, delivery instructions…"
              />
            </label>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-gingham/60 bg-ivory p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-chocolate">Payment</h2>
          <p className="mt-2 text-[12px] leading-relaxed text-chocolate/60">
            All transactions are secure and encrypted. Express wallets and cards are processed by Shopify Payments
            once your store is connected — this storefront records your order and reserves inventory immediately, and
            no card is charged while the shop is in preview.
          </p>

          <div className="mt-5 space-y-2.5">
            {PAYMENT_OPTIONS.map((option) => (
              <label
                key={option.id}
                className={`flex cursor-pointer items-start gap-3 rounded-md border px-4 py-3 transition-colors ${
                  payment === option.id
                    ? "border-chocolate bg-cream"
                    : "border-gingham hover:border-rose"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={payment === option.id}
                  onChange={() => setPayment(option.id)}
                  className="mt-1 h-3.5 w-3.5 accent-chocolate"
                />
                <span>
                  <span className="block text-sm text-chocolate">{option.label}</span>
                  <span className="block text-[11px] text-chocolate/55">{option.hint}</span>
                </span>
              </label>
            ))}
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-md border border-gingham/70 bg-cream p-4 text-[12px] leading-relaxed text-chocolate/70">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-rose" strokeWidth={1.5} />
            When Shopify Payments is connected, customers complete payment on Shopify&apos;s PCI-compliant checkout with
            Shop Pay, Apple Pay, PayPal and all major cards. Orders and inventory sync back to this storefront
            automatically.
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 xl:col-span-4">
        <div className="sticky top-[12.5rem] rounded-lg border border-gingham/60 bg-ivory p-6">
          <h2 className="font-serif text-2xl text-chocolate">Order summary</h2>
          <ul className="mt-5 space-y-3">
            {cart.items.map((item) => (
              <li key={item.key} className="flex items-center gap-3">
                <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-sm bg-cream">
                  <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif text-[15px] text-chocolate">{item.name}</span>
                  <span className="block text-[11px] uppercase tracking-[0.12em] text-chocolate/55">
                    {item.color} · {item.size} · Qty {item.quantity}
                  </span>
                </span>
                <span className="text-sm text-chocolate">{formatPrice(item.priceCents * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <HeartDivider className="my-5" />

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
              <dt>Shipping ({cart.shippingMethod === "express" ? "Express" : "Standard"})</dt>
              <dd>{cart.shippingCents === 0 ? "Free" : formatPrice(cart.shippingCents)}</dd>
            </div>
            <div className="flex items-center justify-between border-t border-gingham/60 pt-3 font-serif text-2xl text-chocolate">
              <dt>Total</dt>
              <dd>{formatPrice(cart.totalCents)}</dd>
            </div>
          </dl>

          {error && (
            <p className="mt-4 rounded-md border border-rose/50 bg-rose/10 px-3 py-2 text-xs text-chocolate">{error}</p>
          )}

          <button type="submit" disabled={submitting} className="btn-primary mt-6 w-full !py-4 disabled:opacity-70">
            {submitting ? "Placing order…" : "Place order"}
          </button>

          <p className="mt-4 flex items-center justify-center gap-2 text-[11px] text-chocolate/55">
            <ShieldCheck className="h-3.5 w-3.5 text-rose" strokeWidth={1.5} /> 30-day returns · Secure SSL checkout
          </p>
        </div>
      </div>
    </form>
  );
}
