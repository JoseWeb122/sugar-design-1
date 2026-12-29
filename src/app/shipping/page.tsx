import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { Prose } from "@/components/site/PageShell";
import { HeartDivider } from "@/components/ui/Decor";

export const metadata: Metadata = {
  title: "Shipping & Processing",
  description:
    "Processing times, shipping rates and delivery estimates for Sugar & Cotton Co. orders, including free shipping over $75.",
};

const RATES = [
  { method: "Standard shipping", time: "3–5 business days", cost: "$6.95 — free over $75" },
  { method: "Express shipping", time: "1–2 business days", cost: "$14.95" },
  { method: "Local pickup (Bentonville, AR)", time: "Ready in 2 business days", cost: "Free" },
];

export default function ShippingPage() {
  return (
    <PageShell
      eyebrow="Shipping & processing"
      title="Made by hand, sent with care"
      intro="Every piece is printed to order in our Arkansas studio. Here is exactly what happens after you press checkout."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Prose>
            <h2>Processing time</h2>
            <p>
              Standard orders are printed and packed within <strong>2–4 business days</strong>. Personalized pieces add
              1–2 business days for hand-lettering. During new collection launches and the first two weeks of November,
              processing can take up to 5 business days — we will always email you if your order is affected.
            </p>
            <h2>Shipping rates &amp; delivery</h2>
            <p>
              Once your parcel leaves the studio, delivery follows the schedule below. You will receive tracking the
              moment your label is created.
            </p>
            <h2>Free shipping</h2>
            <p>
              Standard shipping is complimentary on merchandise orders of <strong>$75 or more</strong> after discounts.
              No code needed — the discount is applied automatically in your bag.
            </p>
            <h2>Where we ship</h2>
            <p>
              We ship to all 50 US states and to Canada. At this time we do not ship internationally beyond Canada; if
              you are ordering from elsewhere, email us and we will quote a custom rate.
            </p>
            <h2>Wrapped with care</h2>
            <p>
              Every order arrives folded in tissue with a cotton sprig sticker and a hand-written thank-you. Gift notes
              are complimentary — add yours in the “notes for our studio” field at checkout and we will leave pricing
              off the packing slip.
            </p>
          </Prose>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-lg border border-gingham/60 bg-ivory p-6">
            <h2 className="font-serif text-2xl text-chocolate">Rates at a glance</h2>
            <ul className="mt-4 divide-y divide-gingham/50">
              {RATES.map((rate) => (
                <li key={rate.method} className="py-3.5">
                  <p className="font-serif text-lg leading-tight text-chocolate">{rate.method}</p>
                  <p className="mt-1 text-[12px] uppercase tracking-[0.12em] text-chocolate/55">{rate.time}</p>
                  <p className="mt-1.5 text-sm text-chocolate/75">{rate.cost}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-lg border border-gingham/60 bg-ivory p-6">
            <h2 className="font-serif text-2xl text-chocolate">Holiday cut-off dates</h2>
            <ul className="mt-3 space-y-2 text-sm text-chocolate/75">
              <li>Thanksgiving delivery: order by November 14</li>
              <li>Christmas delivery (standard): order by December 12</li>
              <li>Christmas delivery (express): order by December 18</li>
            </ul>
            <HeartDivider className="my-6" />
            <p className="text-sm leading-relaxed text-chocolate/70">
              Questions about a specific order? Send your order number to{" "}
              <a href="mailto:hello@sugarandcottonco.com" className="text-chocolate underline">
                hello@sugarandcottonco.com
              </a>{" "}
              and we will look it up right away.
            </p>
            <Link href="/contact" className="btn-primary mt-5 w-full !py-3">
              Contact our studio
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
