import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/cart", "/checkout", "/account", "/wishlist", "/api/"],
      },
    ],
    sitemap: "https://sugarandcottonco.com/sitemap.xml",
  };
}
