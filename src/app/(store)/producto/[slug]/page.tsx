import type { Metadata } from "next";
import { siteUrl } from "@/lib/config";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ProductDetail } from "@/components/product/product-detail";
import { ProductCard } from "@/components/product/product-card";
import { DemoNote } from "@/components/site/demo-note";
import { JsonLd } from "@/components/seo/json-ld";
import { products, getProduct, getRelatedProducts } from "@/lib/data/products";
import { reviews } from "@/lib/data/reviews";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/seo";
import { formatPrice } from "@/lib/format";
import { StarIcon } from "@/components/ui/icons";

type Params = Promise<{ slug: string }>;

/** Reseñas del producto primero; el resto se completa con opiniones generales. */
function reviewsFor(productName: string, limit = 3) {
  const own = reviews.filter((review) => review.product === productName);
  const rest = reviews.filter((review) => review.product !== productName);
  return [...own, ...rest].slice(0, limit);
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Producto" };
  return {
    title: product.name,
    description: product.description.slice(0, 155),
    alternates: { canonical: siteUrl(`/producto/${product.slug}`) },
    openGraph: {
      type: "website",
      title: `${product.name} | TRAZA`,
      description: product.description,
      images: [{ url: siteUrl(product.images[0].src), alt: product.images[0].alt }],
    },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product || !product.published) notFound();

  const related = getRelatedProducts(product, 4);

  return (
    <>
      <JsonLd
        data={[
          productJsonLd(product),
          breadcrumbJsonLd([
            { name: "Inicio", href: "/" },
            { name: "Tienda", href: "/tienda" },
            { name: product.name, href: `/producto/${product.slug}` },
          ]),
        ]}
      />
      <ProductDetail product={product} />

      <section className="container-x mt-14 border-t border-line pt-10 md:mt-20 md:pt-14">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="eyebrow text-stone">Opiniones</h2>
            <div className="mt-3 flex items-baseline gap-3">
              <p className="font-display text-6xl">{product.rating.toFixed(1)}</p>
              <div>
                <div
                  className="flex gap-0.5 text-rust"
                  role="img"
                  aria-label={`Promedio ${product.rating.toFixed(1)} de 5 estrellas`}
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <StarIcon key={index} className="h-4 w-4" filled={index < Math.round(product.rating)} />
                  ))}
                </div>
                <p className="mt-1 text-xs text-stone">{product.reviewCount} reseñas</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-stone">
              Las reseñas se publican después de una compra confirmada. No editamos ni filtramos las opiniones.
            </p>
            <DemoNote className="mt-4 max-w-xs">
              Vista de demostración: el promedio, la cantidad y las opiniones son datos de ejemplo.
            </DemoNote>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {reviewsFor(product.name).map((review) => (
              <div key={review.id} className="py-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em]">{review.author}</span>
                    <span className="text-[11px] text-stone">{review.city}</span>
                  </div>
                  <div className="flex gap-0.5 text-rust" aria-label={`${review.rating} de 5 estrellas`}>
                    {Array.from({ length: review.rating }).map((_, index) => (
                      <StarIcon key={index} className="h-3 w-3" />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x mt-14 pb-4 md:mt-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-stone">También te puede gustar</p>
              <h2 className="display-lg mt-2">Completá el look.</h2>
            </div>
            <Link href="/tienda" className="hidden pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] underline underline-offset-4 sm:block">
              Ver todo
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      <div className="container-x mt-16">
        <div className="grid gap-6 border border-line p-6 sm:grid-cols-[1fr_auto] sm:items-center md:p-10">
          <div className="flex items-center gap-5">
            <div className="relative hidden aspect-[4/5] w-24 shrink-0 overflow-hidden bg-paper-deep sm:block">
              <Image src={product.images[0].src} alt="" fill sizes="96px" className="object-cover" />
            </div>
            <div>
              <p className="eyebrow text-stone">Precio final</p>
              <p className="mt-1 font-display text-2xl">{formatPrice(product.price)}</p>
              <p className="text-xs text-stone">o {formatPrice(product.compareAtPrice ?? product.price)} en 6 cuotas sin interés</p>
            </div>
          </div>
          <Link href="/tienda" className="btn btn-secondary w-full sm:w-auto">
            Seguir comprando
          </Link>
        </div>
      </div>
    </>
  );
}
