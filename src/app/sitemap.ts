import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/config";
import { categories, collections } from "@/lib/data/categories";
import { products } from "@/lib/data/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<{ path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly" }> = [
    { path: "", priority: 1, changeFrequency: "daily" },
    { path: "/tienda", priority: 0.9, changeFrequency: "daily" },
    { path: "/colecciones", priority: 0.7, changeFrequency: "weekly" },
    { path: "/locales", priority: 0.6, changeFrequency: "monthly" },
    { path: "/seguimiento", priority: 0.6, changeFrequency: "monthly" },
    { path: "/nosotros", priority: 0.5, changeFrequency: "monthly" },
    { path: "/ayuda", priority: 0.5, changeFrequency: "monthly" },
    { path: "/envios", priority: 0.5, changeFrequency: "monthly" },
    { path: "/cambios-y-devoluciones", priority: 0.5, changeFrequency: "monthly" },
    { path: "/guia-de-talles", priority: 0.5, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.5, changeFrequency: "monthly" },
    { path: "/contacto", priority: 0.4, changeFrequency: "yearly" },
    { path: "/legales", priority: 0.2, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: siteUrl(route.path),
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...categories.map((category) => ({
      url: siteUrl(`/categoria/${category.slug}`),
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...collections.map((collection) => ({
      url: siteUrl(`/coleccion/${collection.slug}`),
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...products
      .filter((product) => product.published)
      .map((product) => ({
        url: siteUrl(`/producto/${product.slug}`),
        lastModified: new Date(product.createdAt),
        changeFrequency: "weekly" as const,
        priority: 0.85,
      })),
  ];
}
