import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about Sugar & Cotton Co. sizing, shipping, processing times, personalization, care and returns.",
};

const FAQS = [
  {
    q: "How do the sizes run?",
    a: "Our tees are unisex and pre-washed, so they will not shrink noticeably. For a relaxed, lived-in fit, choose your usual size. For a more tailored look, size down. Baby pieces run true to age with a little extra room for cloth diapers. Full measurement charts for baby, children's and adult sizes are available on every product page under “Size chart”.",
  },
  {
    q: "Do you really offer every size from newborn to 3XL?",
    a: "Yes — on our matching family designs. Each design is available in baby sizes (0–3M through 18–24M), children's sizes (2T through 7/8) and adult unisex sizes (S through 3XL). You select and add each size to your bag separately so you can mix colors across the family.",
  },
  {
    q: "How long will my order take?",
    a: "Every piece is printed to order in our Arkansas studio. Please allow 2–4 business days for processing (3–5 business days for personalized items), then 3–5 business days for standard shipping or 1–2 business days for express.",
  },
  {
    q: "Can I choose a different shirt color for the same design?",
    a: "Absolutely. Choose the colorway on the product page and the photos, availability and sizing update for that color. You do not need a separate listing — one product page holds every colorway so you can compare them side by side.",
  },
  {
    q: "Is personalization included?",
    a: "Yes, personalization is complimentary on the styles marked “Personalize it”. Add the year, name or short message at checkout and we will hand-letter it. Personalized items cannot be exchanged, so double-check your spelling.",
  },
  {
    q: "How should I wash my pieces?",
    a: "Machine wash cold, inside out, with like colors. Tumble dry low or hang to dry. Do not iron directly on the print. Avoid fabric softeners on baby cotton — they reduce absorbency and softness. Our water-based inks soften with every wash.",
  },
  {
    q: "Do you accept returns or exchanges?",
    a: "Yes. Unworn, unwashed items with tags attached can be returned or exchanged within 30 days of delivery. Personalized items are final sale. Start a return by emailing hello@sugarandcottonco.com with your order number.",
  },
  {
    q: "What if something arrives damaged?",
    a: "Email a photo to hello@sugarandcottonco.com within 7 days of delivery and we will reprint or refund your piece right away — no need to send the damaged item back.",
  },
  {
    q: "Do you offer bulk or group orders?",
    a: "We love family reunions, church groups and birthday crews. Orders of 15 or more pieces receive tiered pricing and dedicated proofing. Contact us with your design, quantity and deadline.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "Shop Pay, Apple Pay, PayPal and all major credit cards. Payments are processed by Shopify Payments with PCI-compliant encryption once the store is connected — no card details ever touch our servers.",
  },
];

export default function FaqPage() {
  return (
    <PageShell
      eyebrow="Good to know"
      title="Frequently Asked Questions"
      intro="Everything about sizing, processing, care and returns. Still curious? Our studio replies within one business day."
    >
      <div className="mx-auto max-w-3xl divide-y divide-gingham/60 border-y border-gingham/60">
        {FAQS.map((item, index) => (
          <details key={item.q} className="group py-5" open={index === 0}>
            <summary className="flex cursor-pointer items-start justify-between gap-6 font-serif text-xl leading-snug text-chocolate">
              {item.q}
              <span className="mt-1 shrink-0 text-rose transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-[15px] leading-[1.85] text-chocolate/75">{item.a}</p>
          </details>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-3xl rounded-lg border border-gingham/60 bg-ivory p-8 text-center">
        <p className="font-script text-2xl text-rose">Still have a question?</p>
        <h2 className="mt-2 font-serif text-3xl text-chocolate">We are happy to help</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn-primary">
            Contact us
          </Link>
          <Link href="/size-guide" className="btn-outline">
            View size guide
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
