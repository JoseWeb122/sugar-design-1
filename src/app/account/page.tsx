import type { Metadata } from "next";
import Link from "next/link";
import { getOrderByNumber } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import PageShell, { InfoCard } from "@/components/site/PageShell";
import { HeartMotif } from "@/components/ui/Decor";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Account & Order Lookup",
  description: "Look up a Sugar & Cotton Co. order, review your wishlist or contact our studio.",
};

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function AccountPage({ searchParams }: PageProps) {
  const query = await searchParams;
  const raw = Array.isArray(query.order) ? query.order[0] : query.order;
  const result = raw ? await getOrderByNumber(raw.trim().toUpperCase()) : null;

  return (
    <PageShell
      eyebrow="Your account"
      title="Order Lookup & Account"
      intro="Check the status of an order, revisit your saved favorites or send a note to our studio. Full customer accounts with saved addresses arrive with our Shopify customer login."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="rounded-lg border border-gingham/60 bg-ivory p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-chocolate">Track an order</h2>
            <p className="mt-2 text-sm leading-relaxed text-chocolate/65">
              Enter the order number from your confirmation screen (it looks like SC-XXXXXXX).
            </p>
            <form action="/account" method="get" className="mt-5 flex flex-col gap-3 sm:flex-row">
              <input
                name="order"
                defaultValue={raw ?? ""}
                placeholder="SC-XXXXXXXX"
                className="field-input flex-1 uppercase focus:field-input-focus"
              />
              <button type="submit" className="btn-primary">
                Find order
              </button>
            </form>

            {raw && !result && (
              <p className="mt-5 rounded-md border border-rose/40 bg-rose/10 px-4 py-3 text-sm text-chocolate/75">
                We could not find an order with that number. Double-check the confirmation screen or email{" "}
                <a href="mailto:hello@sugarandcottonco.com" className="text-chocolate underline">
                  hello@sugarandcottonco.com
                </a>
                .
              </p>
            )}

            {result && (
              <div className="mt-6 rounded-md border border-gingham/70 bg-cream p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="eyebrow text-rose">{result.order.orderNumber}</p>
                    <h3 className="mt-1 font-serif text-2xl text-chocolate">{result.order.status}</h3>
                  </div>
                  <p className="font-serif text-2xl text-chocolate">{formatPrice(result.order.totalCents)}</p>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-chocolate/75">
                  {result.items.map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-3">
                      <span>
                        {item.name}
                        <span className="text-chocolate/50">
                          {" "}
                          · {item.color} · {item.size} · Qty {item.quantity}
                        </span>
                      </span>
                      <span>{formatPrice(item.unitPriceCents * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[12px] leading-relaxed text-chocolate/60">
                  {result.order.status === "pending"
                    ? "We are printing your pieces now. You will receive tracking as soon as your parcel leaves the studio."
                    : result.order.status === "fulfilled"
                      ? "Your parcel is on its way. Thank you for shopping small with us."
                      : "This order has been updated by our studio team."}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="space-y-6">
            <InfoCard title="Your favorites">
              <p>
                Your wishlist is stored on this device — no password needed. Find it any time in the header.
              </p>
              <Link href="/wishlist" className="btn-outline !px-5 !py-3 !text-[10px]">
                <HeartMotif className="h-3 w-3" /> Open wishlist
              </Link>
            </InfoCard>

            <InfoCard title="Need a hand?">
              <p>
                Sizing questions, bulk family orders or personalization requests — our studio replies within one
                business day.
              </p>
              <p>
                <a href="mailto:hello@sugarandcottonco.com" className="text-chocolate underline">
                  hello@sugarandcottonco.com
                </a>
                <br />
                (479) 555-0184 · Mon–Fri, 9am–4pm CST
              </p>
              <Link href="/contact" className="btn-primary !px-5 !py-3 !text-[10px]">
                Contact our studio
              </Link>
            </InfoCard>

            <InfoCard title="Owner dashboard">
              <p>
                Store owners can manage products, variants, inventory, discounts and orders — and review the Shopify
                integration checklist.
              </p>
              <Link href="/admin" className="btn-outline !px-5 !py-3 !text-[10px]">
                Open store admin
              </Link>
            </InfoCard>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
