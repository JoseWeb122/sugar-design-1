import type { Metadata } from "next";
import Link from "next/link";
import {
  getContactMessages,
  getDiscountCodes,
  getRecentOrders,
  getStoreStats,
  getSubscribers,
} from "@/lib/catalog";
import { getShopifyConfig, SHOPIFY_MAPPING } from "@/lib/shopify";
import { formatPrice } from "@/lib/format";
import AdminNav from "./AdminNav";
import { createDiscountAction } from "./actions";
import { Eyebrow, HeartDivider } from "@/components/ui/Decor";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Store Admin",
  description: "Manage products, variants, inventory, discounts and orders for Sugar & Cotton Co.",
  robots: { index: false, follow: false },
};

export default async function AdminOverviewPage() {
  const [stats, orders, discounts, subscribers, messages] = await Promise.all([
    getStoreStats(),
    getRecentOrders(6),
    getDiscountCodes(),
    getSubscribers(6),
    getContactMessages(6),
  ]);
  const shopify = getShopifyConfig();

  const cards = [
    { label: "Active products", value: String(stats.products), note: "Live on the storefront" },
    { label: "Orders", value: String(stats.orders), note: "All time" },
    { label: "Revenue", value: formatPrice(stats.revenueCents), note: "Gross order value" },
    { label: "Subscribers", value: String(stats.subscribers), note: "Email & SMS list" },
    { label: "Low stock variants", value: String(stats.lowStock), note: "2 or fewer remaining" },
  ];

  return (
    <section className="bg-cream py-12 lg:py-16">
      <div className="container-boutique">
        <Eyebrow>Owner dashboard</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">Store Studio</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-chocolate/70">
          Everything the store owner needs: upload new designs, adjust pricing and inventory, create discount codes and
          move orders through fulfilment. This dashboard writes to the same commerce database the storefront reads.
        </p>

        <div className="mt-8">
          <AdminNav current="/admin" />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {cards.map((card) => (
            <div key={card.label} className="rounded-lg border border-gingham/60 bg-ivory p-5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-chocolate/55">{card.label}</p>
              <p className="mt-2 font-serif text-3xl text-chocolate">{card.value}</p>
              <p className="mt-1 text-[11px] text-chocolate/50">{card.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-gingham/60 bg-ivory p-6">
              <h2 className="font-serif text-2xl text-chocolate">Recent orders</h2>
              {orders.length === 0 ? (
                <p className="mt-3 text-sm text-chocolate/65">
                  No orders yet. Place a test order from the storefront to see it flow through here.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-gingham/50">
                  {orders.map((order) => (
                    <li key={order.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                      <div>
                        <p className="font-serif text-lg leading-tight text-chocolate">{order.orderNumber}</p>
                        <p className="text-[11px] uppercase tracking-[0.12em] text-chocolate/55">
                          {order.customerName} · {order.email}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-chocolate">{formatPrice(order.totalCents)}</p>
                        <p className="text-[11px] uppercase tracking-[0.12em] text-rose">{order.status}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              <Link href="/admin/orders" className="btn-outline mt-5 !px-5 !py-3 !text-[10px]">
                Manage all orders
              </Link>
            </div>

            <div className="mt-6 rounded-lg border border-gingham/60 bg-ivory p-6">
              <h2 className="font-serif text-2xl text-chocolate">Discount codes</h2>
              <ul className="mt-4 divide-y divide-gingham/50">
                {discounts.map((discount) => (
                  <li key={discount.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                    <div>
                      <p className="font-serif text-lg leading-tight text-chocolate">{discount.code}</p>
                      <p className="text-[12px] text-chocolate/60">{discount.description}</p>
                    </div>
                    <span className="rounded-sm bg-rose/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-rose">
                      {discount.kind === "percent"
                        ? `${discount.value}% off`
                        : discount.kind === "fixed"
                          ? `${formatPrice(discount.value)} off`
                          : "Free shipping"}
                      {discount.minSubtotalCents > 0 ? ` · min ${formatPrice(discount.minSubtotalCents)}` : ""}
                    </span>
                  </li>
                ))}
              </ul>

              <form action={createDiscountAction} className="mt-6 grid gap-3 border-t border-gingham/60 pt-5 sm:grid-cols-2">
                <label className="sm:col-span-1">
                  <span className="eyebrow text-chocolate/70">Code</span>
                  <input name="code" required placeholder="SPRING15" className="field-input mt-2 uppercase" />
                </label>
                <label>
                  <span className="eyebrow text-chocolate/70">Type</span>
                  <select name="kind" className="field-input mt-2" defaultValue="percent">
                    <option value="percent">Percent off</option>
                    <option value="fixed">Fixed amount off</option>
                    <option value="shipping">Free shipping</option>
                  </select>
                </label>
                <label>
                  <span className="eyebrow text-chocolate/70">Value (% or $)</span>
                  <input name="value" type="number" min="0" step="0.01" defaultValue="15" className="field-input mt-2" />
                </label>
                <label>
                  <span className="eyebrow text-chocolate/70">Minimum subtotal ($)</span>
                  <input name="minSubtotal" type="number" min="0" step="0.01" defaultValue="0" className="field-input mt-2" />
                </label>
                <label className="sm:col-span-2">
                  <span className="eyebrow text-chocolate/70">Description</span>
                  <input name="description" placeholder="15% off spring styles" className="field-input mt-2" />
                </label>
                <button type="submit" className="btn-primary sm:col-span-2">
                  Save discount code
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-gingham/60 bg-ivory p-6">
              <h2 className="font-serif text-2xl text-chocolate">Shopify integration</h2>
              <p
                className={`mt-4 inline-flex items-center gap-2 rounded-sm px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] ${
                  shopify.configured ? "bg-sage/20 text-sage" : "bg-rose/15 text-rose"
                }`}
              >
                {shopify.configured ? "Connected" : "Awaiting credentials"}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-chocolate/70">
                {shopify.configured
                  ? `Storefront API endpoint: ${shopify.endpoint}. Products, variants and carts can now be served live from Shopify.`
                  : "The storefront currently runs on the built-in commerce catalog. Add SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN to serve live Shopify products and hand carts to Shopify's hosted checkout."}
              </p>

              <HeartDivider className="my-6" />

              <ul className="space-y-4">
                {SHOPIFY_MAPPING.map((item) => (
                  <li key={item.local}>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-chocolate">{item.local}</p>
                    <p className="mt-1 text-[12px] font-medium text-rose">→ {item.shopify}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-chocolate/65">{item.note}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-lg border border-gingham/60 bg-ivory p-6">
              <h2 className="font-serif text-2xl text-chocolate">New subscribers</h2>
              {subscribers.length === 0 ? (
                <p className="mt-3 text-sm text-chocolate/65">No subscribers yet.</p>
              ) : (
                <ul className="mt-4 space-y-2.5 text-sm text-chocolate/75">
                  {subscribers.map((subscriber) => (
                    <li key={subscriber.id} className="flex items-center justify-between gap-3">
                      <span className="truncate">{subscriber.email}</span>
                      <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] text-chocolate/45">
                        {subscriber.smsConsent ? "Email + SMS" : "Email"}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6 rounded-lg border border-gingham/60 bg-ivory p-6">
              <h2 className="font-serif text-2xl text-chocolate">Studio inbox</h2>
              {messages.length === 0 ? (
                <p className="mt-3 text-sm text-chocolate/65">No messages yet.</p>
              ) : (
                <ul className="mt-4 space-y-3 text-sm text-chocolate/75">
                  {messages.map((message) => (
                    <li key={message.id} className="border-b border-gingham/40 pb-3 last:border-0 last:pb-0">
                      <p className="text-[12px] uppercase tracking-[0.12em] text-chocolate">
                        {message.name} · {message.subject ?? "General"}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-chocolate/65">
                        {message.message}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
