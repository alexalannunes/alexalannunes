import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/sobre-min`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/loja/mercado-livre`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...products.map((p) => ({
      url: `${SITE_URL}/loja/mercado-livre/${p.slug}`,
      lastModified: new Date(p.atualizadoEm),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
