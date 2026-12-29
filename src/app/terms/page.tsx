import type { Metadata } from "next";
import PageShell, { Prose } from "@/components/site/PageShell";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply when you shop with Sugar & Cotton Co.",
};

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Terms"
      title="Terms & Conditions"
      intro="The short version: we will make beautiful, safe products, ship them quickly and treat you fairly. Here are the details."
      narrow
    >
      <Prose>
        <p className="text-[12px] uppercase tracking-[0.16em] text-chocolate/50">Last updated: January 2026</p>

        <h2>Using this site</h2>
        <p>
          By browsing or ordering from Sugar &amp; Cotton Co. you agree to these terms. You must be at least 18 years old
          (or have permission from a parent or guardian) to place an order.
        </p>

        <h2>Orders and pricing</h2>
        <p>
          All prices are shown in US dollars and exclude sales tax where applicable. An order confirmation is an
          acknowledgement that we received your order; our acceptance happens when we begin printing. If a product is
          mispriced or unavailable we will contact you before charging anything and offer a substitute or refund.
        </p>

        <h2>Payment</h2>
        <p>
          Payments are processed by Shopify Payments and its partners (Shop Pay, Apple Pay, PayPal and major card
          networks) once the store is connected. Inventory is reserved when you place your order.
        </p>

        <h2>Shipping and processing</h2>
        <p>
          Processing takes 2–4 business days; personalized items add 1–2 business days. Delivery estimates are provided
          by our carriers and are not guaranteed. Risk of loss passes to you on delivery.
        </p>

        <h2>Returns</h2>
        <p>
          Unworn, unwashed items with tags attached may be returned or exchanged within 30 days of delivery. Personalized
          and final-sale items are not returnable. Full details are on our Returns &amp; Exchanges page.
        </p>

        <h2>Product information</h2>
        <p>
          We photograph our pieces in natural light and describe colors carefully, but screens vary. Slight variations
          in garment-dyed cotton, print placement and hand-lettering are part of what makes small-batch apparel special.
        </p>

        <h2>Intellectual property</h2>
        <p>
          All artwork, copy, photography and the Sugar &amp; Cotton Co. name and bow mark are our property. Please do not
          reproduce our designs or images without written permission.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, our liability for any claim related to an order is limited to the
          amount you paid for that order. Nothing in these terms affects consumer rights that cannot be waived.
        </p>

        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of the State of Arkansas, USA. Questions? Email
          hello@sugarandcottonco.com.
        </p>
      </Prose>
    </PageShell>
  );
}
