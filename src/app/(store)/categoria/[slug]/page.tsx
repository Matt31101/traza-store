import type { Metadata } from "next";
import { siteUrl } from "@/lib/config";
import { notFound } from "next/navigation";
import { Catalog } from "@/components/catalog/catalog";
import { categories, getCategory } from "@/lib/data/categories";
import { getProductsByCategory } from "@/lib/data/products";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Categoría" };
  return {
    title: category.name,
    description: `${category.description} Comprá ${category.name.toLowerCase()} TRAZA online con envío a todo el país.`,
    alternates: { canonical: siteUrl(`/categoria/${category.slug}`) },
    openGraph: {
      title: `${category.name} | TRAZA`,
      description: category.description,
      images: [{ url: siteUrl(category.image), width: 1200, height: 1500, alt: category.name }],
    },
  };
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const products = getProductsByCategory(slug);

  return (
    <Catalog
      products={products}
      eyebrow={category.sizesLabel}
      title={`${category.name}.`}
      description={category.description}
      showCategoryFilter={false}
    />
  );
}
