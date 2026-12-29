import type { Metadata } from "next";
import CheckoutClient from "@/components/checkout/CheckoutClient";
import { Eyebrow } from "@/components/ui/Decor";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Sugar & Cotton Co. order.",
};

export default function CheckoutPage() {
  return (
    <>
      <section className="paper border-b border-gingham/60 py-12 lg:py-14">
        <div className="container-boutique">
          <Eyebrow>Secure checkout</Eyebrow>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">Checkout</h1>
        </div>
      </section>

      <section className="bg-cream py-12 lg:py-16">
        <div className="container-boutique">
          <CheckoutClient />
        </div>
      </section>
    </>
  );
}
