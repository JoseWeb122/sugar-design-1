import type { MetadataRoute } from "next";

const BASE_URL = "https://sugarandcottonco.com";

const COLLECTION_SLUGS = [
  "new-arrivals",
  "best-sellers",
  "sale",
  "baby-toddler",
  "girls",
  "boys",
  "adult-shirts",
  "matching-family",
  "seasonal",
];

const STATIC_ROUTES = [
  "",
  "/collections",
  "/about",
  "/faq",
  "/shipping",
  "/returns",
  "/size-guide",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...STATIC_ROUTES.map((route) => ({
      url: `${BASE_URL}${route}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.6,
    })),
    ...COLLECTION_SLUGS.map((slug) => ({
      url: `${BASE_URL}/collections/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
