import type { Metadata } from "next";
import PageShell, { Prose } from "@/components/site/PageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Sugar & Cotton Co. collects, uses and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Privacy"
      title="Privacy Policy"
      intro="We collect only what we need to print, pack and deliver your order — and we never sell your information."
      narrow
    >
      <Prose>
        <p className="text-[12px] uppercase tracking-[0.16em] text-chocolate/50">Last updated: January 2026</p>

        <h2>What we collect</h2>
        <p>
          When you place an order we collect your name, email address, shipping address, optional phone number and the
          details of what you ordered. If you join our list we also store your email, optional mobile number and your
          SMS consent choice. If you contact us, we keep your message so we can help.
        </p>

        <h2>How we use it</h2>
        <ul>
          <li>To print, pack, ship and support your order</li>
          <li>To send order updates by email</li>
          <li>To send marketing emails and, with your consent, SMS messages you can opt out of at any time</li>
          <li>To prevent fraud and improve our storefront</li>
        </ul>

        <h2>Payments</h2>
        <p>
          We never see or store full card numbers. Payments are handled by Shopify Payments and its processors (Shop Pay,
          Apple Pay, PayPal and card networks) on PCI-DSS compliant infrastructure. Our servers only ever hold an order
          record and a payment method label.
        </p>

        <h2>Cookies &amp; local storage</h2>
        <p>
          Your shopping bag, discount code, shipping choice and wishlist are stored in your browser&apos;s local storage
          so your bag survives a refresh. We do not run third-party advertising trackers on this storefront.
        </p>

        <h2>Sharing</h2>
        <p>
          We share the minimum necessary information with the partners who help us operate: our shipping carriers, our
          email and SMS provider, and our payment processor. We never sell personal information.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask us to access, correct or delete your information at any time by emailing
          hello@sugarandcottonco.com. Marketing emails include a one-click unsubscribe link, and you can reply STOP to
          any text message.
        </p>

        <h2>Children&apos;s privacy</h2>
        <p>
          Our shop is intended for adults purchasing for their families. We do not knowingly collect information from
          children under 13.
        </p>

        <h2>Contact</h2>
        <p>
          Sugar &amp; Cotton Co. · 108 Whitewash Lane, Bentonville, AR 72712 · hello@sugarandcottonco.com
        </p>
      </Prose>
    </PageShell>
  );
}
