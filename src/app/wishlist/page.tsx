import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";
import WishlistClient from "@/components/wishlist/WishlistClient";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved Sugar & Cotton Co. favorites.",
};

export default function WishlistPage() {
  return (
    <PageShell
      eyebrow="Saved for later"
      title="Your Sweet List"
      intro="Tap the heart on any style to keep it here. Your favorites stay on this device, so they are waiting when you come back."
    >
      <WishlistClient />
    </PageShell>
  );
}
