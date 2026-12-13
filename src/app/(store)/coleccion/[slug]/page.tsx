import type { Metadata } from "next";
import { siteUrl } from "@/lib/config";
import { notFound } from "next/navigation";
import { Catalog } from "@/components/catalog/catalog";
import { collections, getCollection } from "@/lib/data/categories";
import { getProductsByCollection } from "@/lib/data/products";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return { title: "Colección" };
  return {
    title: collection.name,
    description: collection.description,
    alternates: { canonical: siteUrl(`/coleccion/${collection.slug}`) },
    openGraph: {
      title: `${collection.name} | TRAZA`,
      description: collection.description,
      images: [{ url: siteUrl(collection.image), width: 1200, height: 1500, alt: collection.name }],
    },
  };
}

export default async function CollectionPage({ params }: { params: Params }) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const products = getProductsByCollection(slug);

  return (
    <Catalog
      products={products}
      eyebrow={collection.tagline}
      title={`${collection.name}.`}
      description={collection.description}
      showCategoryFilter
    />
  );
}
