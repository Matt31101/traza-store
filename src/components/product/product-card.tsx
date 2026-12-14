import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { categories } from "@/lib/data/categories";
import { formatInstallment, formatPrice, transferPrice } from "@/lib/format";
import { totalStock } from "@/lib/data/products";
import { ArrowUpRightIcon } from "@/components/ui/icons";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const category = categories.find((item) => item.slug === product.category);
  const stock = totalStock(product);
  const sale = product.compareAtPrice ? Math.round((1 - product.price / product.compareAtPrice) * 100) : 0;

  return (
    <article className="group flex h-full flex-col">
      <Link href={`/producto/${product.slug}`} className="block">
        <div className="product-sheen relative aspect-[4/5] overflow-hidden rounded-[18px] bg-paper-deep">
          <Image
            src={product.images[0].src}
            alt={product.images[0].alt}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="photo-grade object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.045]"
          />
          {product.images[1] && (
            <Image
              src={product.images[1].src}
              alt=""
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="photo-grade object-cover opacity-0 transition duration-700 group-hover:opacity-100"
            />
          )}
          <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
            {product.isNew && (
              <span className="rounded-full bg-ink px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-paper">Nuevo</span>
            )}
            {sale > 0 && (
              <span className="rounded-full bg-rust px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-paper">-{sale}%</span>
            )}
            {!product.isNew && stock > 0 && stock <= 12 && (
              <span className="rounded-full bg-night/70 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-ink backdrop-blur-sm">Últimas unidades</span>
            )}
          </div>
          <span className="absolute bottom-3 right-3 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-ink text-paper opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRightIcon className="h-4 w-4" />
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
          <Link href={`/producto/${product.slug}`} className="block min-w-0">
            <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-stone">{category?.name}</p>
            <h3 className="mt-1 font-display text-lg leading-tight tracking-[-0.01em] md:text-xl">
              {product.name}
            </h3>
          </Link>
          <div className="shrink-0 text-right">
            {product.compareAtPrice && (
              <p className="text-[11px] text-stone line-through">{formatPrice(product.compareAtPrice)}</p>
            )}
            <p className="text-sm font-medium">{formatPrice(product.price)}</p>
            <p className="text-[10px] font-medium text-rust">
              {formatPrice(transferPrice(product.price))} c/ transf.
            </p>
          </div>
        </div>
        <p className="mt-auto pt-1.5 text-[10px] text-stone">{formatInstallment(product.price)}</p>
      </div>
    </article>
  );
}
