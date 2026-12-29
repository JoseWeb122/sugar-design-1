import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { getOrderByNumber } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { CottonSprig, Eyebrow, HeartDivider } from "@/components/ui/Decor";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Thank you for your Sugar & Cotton Co. order.",
};

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function CheckoutSuccessPage({ searchParams }: PageProps) {
  const query = await searchParams;
  const raw = Array.isArray(query.order) ? query.order[0] : query.order;
  const result = raw ? await getOrderByNumber(raw) : null;

  const address = (result?.order.shippingAddress ?? {}) as Record<string, string>;

  return (
    <section className="bg-cream py-16 lg:py-24">
      <div className="container-boutique">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-lg border border-gingham/60 bg-ivory p-8 text-center sm:p-12">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-rose text-cream">
              <Check className="h-6 w-6" strokeWidth={2} />
            </span>
            <Eyebrow className="mt-6 justify-center">Order confirmed</Eyebrow>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">
              Thank you, <span className="font-script text-rose">sweet friend</span>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-chocolate/70">
              {result
                ? `Your order ${result.order.orderNumber} is in our studio queue. We print every piece to order, so please allow 2–4 business days before it ships.`
                : "Your order has been received. We print every piece to order, so please allow 2–4 business days before it ships."}
            </p>

            {result && (
              <>
                <HeartDivider className="my-8" />
                <ul className="space-y-3 text-left">
                  {result.items.map((item) => (
                    <li key={item.id} className="flex items-center gap-4">
                      {item.image && (
                        <span className="relative h-20 w-16 shrink-0 overflow-hidden rounded-sm bg-cream">
                          <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block font-serif text-[17px] leading-snug text-chocolate">{item.name}</span>
                        <span className="block text-[11px] uppercase tracking-[0.12em] text-chocolate/55">
                          {item.color} · {item.size} · Qty {item.quantity}
                        </span>
                        {item.personalization && (
                          <span className="block text-[11px] italic text-chocolate/55">
                            “{item.personalization}”
                          </span>
                        )}
                      </span>
                      <span className="text-sm text-chocolate">
                        {formatPrice(item.unitPriceCents * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <HeartDivider className="my-8" />

                <dl className="space-y-2 text-left text-sm">
                  <div className="flex items-center justify-between text-chocolate/75">
                    <dt>Subtotal</dt>
                    <dd>{formatPrice(result.order.subtotalCents)}</dd>
                  </div>
                  {result.order.discountCents > 0 && (
                    <div className="flex items-center justify-between text-rose">
                      <dt>Discount {result.order.discountCode ? `(${result.order.discountCode})` : ""}</dt>
                      <dd>−{formatPrice(result.order.discountCents)}</dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-chocolate/75">
                    <dt>Shipping ({result.order.shippingMethod})</dt>
                    <dd>{result.order.shippingCents === 0 ? "Free" : formatPrice(result.order.shippingCents)}</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-gingham/60 pt-3 font-serif text-2xl text-chocolate">
                    <dt>Total</dt>
                    <dd>{formatPrice(result.order.totalCents)}</dd>
                  </div>
                </dl>

                <div className="mt-8 grid gap-4 text-left text-[13px] leading-relaxed text-chocolate/70 sm:grid-cols-2">
                  <div className="rounded-md border border-gingham/70 bg-cream p-4">
                    <p className="eyebrow text-chocolate">Shipping to</p>
                    <p className="mt-2">
                      {result.order.customerName}
                      <br />
                      {address.address1}
                      {address.address2 ? (
                        <>
                          <br />
                          {address.address2}
                        </>
                      ) : null}
                      <br />
                      {address.city}, {address.state} {address.postalCode}
                      <br />
                      {address.country}
                    </p>
                  </div>
                  <div className="rounded-md border border-gingham/70 bg-cream p-4">
                    <p className="eyebrow text-chocolate">Order status</p>
                    <p className="mt-2">
                      Status: <span className="text-chocolate capitalize">{result.order.status}</span>
                      <br />
                      Payment: {result.order.paymentMethod.replace(/_/g, " ")}
                      <br />
                      Confirmation sent to {result.order.email}
                    </p>
                  </div>
                </div>
              </>
            )}

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/collections/new-arrivals" className="btn-primary">
                Continue shopping
              </Link>
              <Link href="/account" className="btn-outline">
                Track this order
              </Link>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4 opacity-70">
            <CottonSprig className="h-24 w-16" />
            <p className="max-w-xs font-script text-2xl leading-snug text-chocolate">
              Sweet styles, made just for your family.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
