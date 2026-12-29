import type { Metadata } from "next";
import CartClient from "@/components/cart/CartClient";
import { Eyebrow } from "@/components/ui/Decor";

export const metadata: Metadata = {
  title: "Your Bag",
  description: "Review your Sugar & Cotton Co. bag, apply a discount code and estimate shipping.",
};

export default function CartPage() {
  return (
    <>
      <section className="paper border-b border-gingham/60 py-12 lg:py-14">
        <div className="container-boutique">
          <Eyebrow>Almost yours</Eyebrow>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">Your Shopping Bag</h1>
        </div>
      </section>

      <section className="bg-cream py-12 lg:py-16">
        <div className="container-boutique">
          <CartClient />
        </div>
      </section>
    </>
  );
}
