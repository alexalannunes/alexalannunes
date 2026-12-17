import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { products } from "@/lib/products";
import { guias } from "@/lib/guias";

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
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/loja/mercado-livre/guias`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...guias.map((g) => ({
      url: `${SITE_URL}/loja/mercado-livre/guias/${g.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((p) => ({
      url: `${SITE_URL}/loja/mercado-livre/${p.slug}`,
      lastModified: new Date(p.atualizadoEm),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
