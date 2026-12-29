import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Jost, Parisienne } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import ToastHost from "@/components/site/ToastHost";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const parisienne = Parisienne({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-parisienne",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sugarandcottonco.com"),
  title: {
    default: "Sugar & Cotton Co. | Sweet Styles for Every Season",
    template: "%s | Sugar & Cotton Co.",
  },
  description:
    "Sugar & Cotton Co. is a boutique family apparel shop: organic baby and toddler clothing, girls' and boys' outfits, adult graphic tees and matching family shirts, thoughtfully printed in small batches.",
  keywords: [
    "matching family shirts",
    "baby clothes boutique",
    "toddler graphic tees",
    "girls dresses",
    "boys tees",
    "adult graphic tees",
    "family outfits",
  ],
  openGraph: {
    title: "Sugar & Cotton Co. | Sweet Styles for Every Season",
    description:
      "Thoughtfully styled favorites for your little ones, your family, and every moment in between.",
    type: "website",
    images: ["/images/hero-family.jpg"],
  },
  icons: {
    icon: "/brand/sugar-cotton-logo.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${parisienne.variable} ${jost.variable}`}>
      <body className="bg-cream text-chocolate antialiased">
        <StoreProvider>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <CartDrawer />
          <ToastHost />
        </StoreProvider>
      </body>
    </html>
  );
}
