"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { categories } from "@/lib/data/categories";
import { stockFor } from "@/lib/data/products";
import { cn, formatInstallment, formatPrice, transferPrice } from "@/lib/format";
import { commerce, whatsappLink } from "@/lib/config";
import BlurText from "@/components/react-bits/BlurText/BlurText";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  RulerIcon,
  StarIcon,
  TruckIcon,
  WhatsappIcon,
} from "@/components/ui/icons";

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [colorSlug, setColorSlug] = useState(product.colors[0].slug);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  const color = product.colors.find((option) => option.slug === colorSlug) ?? product.colors[0];
  const category = categories.find((item) => item.slug === product.category);
  const sale = product.compareAtPrice ? Math.round((1 - product.price / product.compareAtPrice) * 100) : 0;

  const sizesWithStock = useMemo(
    () => product.sizes.map((sizeOption) => ({ size: sizeOption, stock: stockFor(product, colorSlug, sizeOption) })),
    [product, colorSlug],
  );

  const selectedStock = size ? stockFor(product, colorSlug, size) : 0;

  function chooseColor(slug: string) {
    setColorSlug(slug);
    setError("");
    if (size && stockFor(product, slug, size) === 0) setSize("");
  }

  function addToCart() {
    if (!size) {
      setError("Elegí un talle para continuar.");
      return;
    }
    if (selectedStock === 0) {
      setError("Ese talle se agotó. Probá otro color o talle.");
      return;
    }
    addItem({
      variantId: `${product.slug}-${colorSlug}-${size}`,
      productSlug: product.slug,
      name: product.name,
      image: product.images[0].src,
      price: product.price,
      size,
      colorName: color.name,
      colorSlug,
      qty,
      maxQty: selectedStock,
    });
    setError("");
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="container-x py-4 md:py-8">
      <nav aria-label="Ruta de navegación" className="py-3 text-[11px] text-stone">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-ink">Inicio</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/tienda" className="hover:text-ink">Tienda</Link></li>
          {category && (
            <>
              <li aria-hidden="true">/</li>
              <li><Link href={`/categoria/${category.slug}`} className="hover:text-ink">{category.name}</Link></li>
            </>
          )}
          <li aria-hidden="true">/</li>
          <li className="text-ink" aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12 xl:gap-16">
        <div>
          <div className="flex flex-col-reverse gap-3 md:flex-row">
            <div className="flex gap-2 overflow-x-auto no-scrollbar md:w-[88px] md:flex-col md:overflow-visible">
              {product.images.map((image, index) => (
                <button
                  key={image.src + index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Ver imagen ${index + 1}`}
                  aria-current={activeImage === index}
                  className={cn(
                    "relative aspect-[4/5] w-16 shrink-0 overflow-hidden bg-paper-deep transition md:w-full",
                    activeImage === index ? "ring-1 ring-ink" : "opacity-70 hover:opacity-100",
                  )}
                >
                  <Image src={image.src} alt="" fill sizes="88px" className="object-cover" />
                </button>
              ))}
            </div>

            <div className="relative aspect-[4/5] flex-1 overflow-hidden bg-paper-deep">
              <Image
                src={product.images[activeImage]?.src ?? product.images[0].src}
                alt={product.images[activeImage]?.alt ?? product.name}
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
              <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
                {product.isNew && (
                  <span className="bg-paper px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.14em]">Nuevo</span>
                )}
                {sale > 0 && (
                  <span className="bg-rust px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-paper">-{sale}%</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-stone">{category?.name}</p>
              <BlurText as="h1" text={product.name} className="display-lg mt-2" animateBy="words" direction="bottom" delay={90} stepDuration={0.45} trigger="view" />
            </div>
            <div className="flex shrink-0 items-center gap-1 pt-1 text-xs text-stone">
              <StarIcon className="h-3.5 w-3.5 text-rust" />
              <span className="font-medium text-ink">{product.rating.toFixed(1)}</span>
              <span>({product.reviewCount})</span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="font-display text-3xl tracking-tight">{formatPrice(product.price)}</p>
            {product.compareAtPrice && (
              <p className="text-base text-stone line-through">{formatPrice(product.compareAtPrice)}</p>
            )}
          </div>
          <p className="mt-1.5 text-sm font-semibold uppercase tracking-[0.05em] text-rust">
            {formatPrice(transferPrice(product.price))} con transferencia (-20%)
          </p>
          <p className="mt-1 text-xs text-stone">{formatInstallment(product.price)}</p>

          <p className="mt-6 max-w-prose text-sm leading-relaxed text-stone">{product.description}</p>

          <div className="mt-7">
            <div className="flex items-baseline justify-between">
              <p className="eyebrow">Color</p>
              <p className="text-xs text-stone">{color.name}</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {product.colors.map((option) => (
                <button
                  key={option.slug}
                  type="button"
                  onClick={() => chooseColor(option.slug)}
                  aria-label={option.name}
                  aria-pressed={option.slug === colorSlug}
                  title={option.name}
                  className={cn(
                    "grid h-9 w-9 place-items-center rounded-full border border-line transition",
                    option.slug === colorSlug && "ring-2 ring-ink ring-offset-2 ring-offset-paper",
                  )}
                  style={{ backgroundColor: option.hex }}
                >
                  {option.slug === colorSlug && <CheckIcon className="h-4 w-4" style={{ color: option.slug === "blanco" || option.slug === "crudo" ? "#0B0B0B" : "#F4F1EC" }} />}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-baseline justify-between">
              <p className="eyebrow">Talle</p>
              <Link href="/guia-de-talles" className="flex min-h-6 items-center gap-1 text-[11px] uppercase tracking-[0.1em] text-stone underline underline-offset-4 hover:text-ink">
                <RulerIcon className="h-3.5 w-3.5" /> Guía de talles
              </Link>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
              {sizesWithStock.map(({ size: sizeOption, stock }) => {
                const soldOut = stock === 0;
                return (
                  <button
                    key={sizeOption}
                    type="button"
                    disabled={soldOut}
                    onClick={() => {
                      setSize(sizeOption);
                      setError("");
                      setQty(1);
                    }}
                    aria-pressed={size === sizeOption}
                    aria-label={soldOut ? `Talle ${sizeOption}, agotado` : `Talle ${sizeOption}`}
                    className={cn(
                      "relative border py-2.5 text-xs font-medium transition",
                      size === sizeOption ? "border-ink bg-ink text-paper" : "border-line hover:border-ink",
                      soldOut && "cursor-not-allowed border-line text-stone/50 line-through hover:border-line",
                    )}
                  >
                    {sizeOption}
                  </button>
                );
              })}
            </div>
            {size && selectedStock > 0 && selectedStock <= 4 && (
              <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.08em] text-rust">
                Últimas {selectedStock} unidades
              </p>
            )}
          </div>

          <div className="mt-6 flex items-stretch gap-3">
            <div className="flex items-center border border-line">
              <button type="button" onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="Restar" className="grid h-12 w-11 place-items-center transition hover:bg-paper-deep">−</button>
              <span className="grid h-12 w-8 place-items-center text-sm" aria-live="polite">{qty}</span>
              <button type="button" onClick={() => setQty((value) => Math.min(selectedStock || 1, value + 1))} aria-label="Sumar" disabled={qty >= (selectedStock || 1)} className="grid h-12 w-11 place-items-center transition hover:bg-paper-deep disabled:opacity-30">+</button>
            </div>
            <button type="button" onClick={addToCart} className="btn btn-primary flex-1">
              {added ? "Agregado ✓" : "Agregar al carrito"}
            </button>
          </div>
          {error && <p role="alert" className="mt-2 text-xs text-rust">{error}</p>}

          <a
            href={whatsappLink(`Hola TRAZA, quiero consultar por ${product.name}${size ? ` talle ${size}` : ""}.`)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex w-full items-center justify-center gap-2 border border-line py-3 text-[11px] font-semibold uppercase tracking-[0.12em] transition hover:border-ink"
          >
            <WhatsappIcon className="h-4 w-4" /> Consultar por WhatsApp
          </a>

          <ul className="mt-6 space-y-2 border-y border-line py-4 text-xs text-stone">
            <li className="flex items-center gap-2"><TruckIcon className="h-4 w-4 shrink-0" /> Envío gratis desde {formatPrice(commerce.freeShippingFrom)} · Retiro en 4 locales</li>
            <li className="flex items-center gap-2"><ArrowRightIcon className="h-4 w-4 shrink-0" /> 3 y 6 cuotas sin interés con Mercado Pago</li>
            <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 shrink-0" /> Primer cambio sin cargo dentro de los {commerce.returnDays} días</li>
          </ul>

          <div className="mt-2 divide-y divide-line">
            <Accordion title="Detalles del producto" defaultOpen>
              <ul className="space-y-1.5">
                {product.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink" />
                    {detail}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-stone">Calce: {product.fit}. {product.modelNotes}</p>
            </Accordion>
            <Accordion title="Composición y cuidados">
              <p className="text-stone">Composición: {product.composition}</p>
              <ul className="mt-2 space-y-1">
                {product.care.map((care) => (
                  <li key={care}>{care}</li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Envíos y devoluciones">
              <p className="text-stone">
                Despachamos con Andreani de lunes a viernes. En Mar del Plata llega en 24 a 48 h. Retiro gratis en cualquiera de nuestros 4 locales.
              </p>
              <p className="mt-2 text-stone">Ver <Link href="/envios" className="underline underline-offset-4">política de envíos</Link> y <Link href="/cambios-y-devoluciones" className="underline underline-offset-4">cambios</Link>.</p>
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-left text-[11px] font-semibold uppercase tracking-[0.12em]"
      >
        {title}
        <ChevronDownIcon className={cn("h-4 w-4 transition", open && "rotate-180")} />
      </button>
      {open && <div className="pb-4 text-sm leading-relaxed">{children}</div>}
    </div>
  );
}
