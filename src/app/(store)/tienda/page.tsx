import type { Metadata } from "next";
import { Catalog } from "@/components/catalog/catalog";
import { products } from "@/lib/data/products";
import { siteUrl } from "@/lib/config";

export const metadata: Metadata = {
  title: "Tienda",
  description: "Toda la indumentaria urbana TRAZA: remeras oversize, buzos, camperas, denim, calzado y accesorios.",
  alternates: { canonical: siteUrl("/tienda") },
};

export default function TiendaPage() {
  return (
    <Catalog
      products={products.filter((product) => product.published)}
      eyebrow="Tienda"
      title="Toda la tienda."
      description="Sin vueltas: filtrá por talle, color y calce. Todo lo que ves está disponible y sale de nuestros locales."
      showCategoryFilter
    />
  );
}
