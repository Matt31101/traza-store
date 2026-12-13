import type { MetadataRoute } from "next";
import { site, siteUrl, withBasePath } from "@/lib/config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/", "/carrito", "/checkout", "/cuenta", "/pedido", "/seguimiento", "/buscar"].map(withBasePath),
      },
    ],
    sitemap: siteUrl("/sitemap.xml"),
    host: site.url,
  };
}
