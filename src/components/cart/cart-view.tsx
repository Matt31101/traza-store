"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { commerce, whatsappLink } from "@/lib/config";
import { resolveCoupon, saveCoupon } from "@/lib/shipping";
import { cn, formatInstallment, formatPrice, transferPrice } from "@/lib/format";
import { ProductCard } from "@/components/product/product-card";
import { getBestSellers } from "@/lib/data/products";
import {
  ArrowRightIcon,
  CardIcon,
  CheckIcon,
  MinusIcon,
  PinIcon,
  PlusIcon,
  ReturnIcon,
  TrashIcon,
  TruckIcon,
} from "@/components/ui/icons";

const suggestions = getBestSellers(3);

export function CartView() {
  const { items, subtotal, count, updateQty, removeItem, hydrated } = useCart();
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState<{ ok: boolean; text: string } | null>(null);

  if (!hydrated) {
    return (
      <div className="container-x py-20">
        <h1 className="sr-only">Tu carrito</h1>
        <div className="h-8 w-48 animate-pulse bg-paper-deep" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-x py-16 md:py-24">
        <div className="mx-auto max-w-lg text-center">
          <p className="eyebrow text-stone">Carrito</p>
          <h1 className="display-xl mt-3">Todavía está vacío.</h1>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            Sumá una remera, un jean o la campera que venías mirando. Si no sabés por dónde empezar, mirá los más vendidos.
          </p>
          <Link href="/tienda" className="btn btn-primary mt-8">
            Ver la tienda
          </Link>
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <p className="eyebrow text-stone">Los que no fallan</p>
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 md:gap-4">
            {suggestions.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const transferTotal = transferPrice(subtotal);
  const savings = subtotal - transferTotal;
  const remaining = Math.max(0, commerce.freeShippingFrom - subtotal);

  return (
    <div className="container-x py-8 md:py-12">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="eyebrow text-stone">Carrito</p>
          <h1 className="display-xl mt-2">
            Tu selección <span className="text-stone">({count})</span>
          </h1>
        </div>
        <Link href="/tienda" className="text-[11px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4">
          Seguir comprando
        </Link>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <div>
          <div className="border border-line bg-paper-deep/30 px-4 py-3 text-xs">
            {remaining > 0 ? (
              <>Te faltan <strong>{formatPrice(remaining)}</strong> para el envío gratis.</>
            ) : (
              <span className="font-semibold uppercase tracking-[0.08em] text-rust">Tenés envío gratis ✓</span>
            )}
          </div>

          <ul className="mt-2 divide-y divide-line border-b border-line">
            {items.map((line) => (
              <li key={line.variantId} className="flex gap-4 py-5">
                <Link href={`/producto/${line.productSlug}`} className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden bg-paper-deep sm:w-28">
                  <Image src={line.image} alt={line.name} fill sizes="112px" className="object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link href={`/producto/${line.productSlug}`} className="font-display text-base leading-tight tracking-tight sm:text-lg">
                        {line.name}
                      </Link>
                      <p className="mt-1 text-xs text-stone">
                        {line.colorName} · Talle {line.size}
                      </p>
                      {line.maxQty <= 4 && (
                        <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.08em] text-rust">
                          Quedan {line.maxQty} en stock
                        </p>
                      )}
                    </div>
                    <button type="button" onClick={() => removeItem(line.variantId)} aria-label={`Quitar ${line.name}`} className="p-1 text-stone transition hover:text-rust">
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                    <div className="flex h-9 items-center border border-line">
                      <button type="button" onClick={() => updateQty(line.variantId, line.qty - 1)} aria-label="Restar una unidad" className="grid h-full w-9 place-items-center transition hover:bg-paper-deep">
                        <MinusIcon className="h-3 w-3" />
                      </button>
                      <span className="grid h-full w-8 place-items-center text-xs" aria-live="polite">{line.qty}</span>
                      <button type="button" onClick={() => updateQty(line.variantId, line.qty + 1)} disabled={line.qty >= line.maxQty} aria-label="Sumar una unidad" className="grid h-full w-9 place-items-center transition hover:bg-paper-deep disabled:opacity-30">
                        <PlusIcon className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{formatPrice(line.price * line.qty)}</p>
                      <p className="text-[11px] text-rust">{formatPrice(transferPrice(line.price) * line.qty)} c/ transferencia</p>
                      <p className="mt-0.5 text-[10px] text-stone">{formatInstallment(line.price * line.qty, 6)}</p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-stone">
            <span className="flex items-center gap-2"><TruckIcon className="h-4 w-4" /> Envío a todo el país</span>
            <span className="flex items-center gap-2"><ReturnIcon className="h-4 w-4" /> Primer cambio gratis</span>
            <span className="flex items-center gap-2"><CardIcon className="h-4 w-4" /> 3 y 6 cuotas sin interés</span>
          </div>
        </div>

        <aside aria-label="Resumen de compra">
          <div className="border border-line p-6 lg:sticky lg:top-24">
            <p className="display-sm">Resumen</p>

            <div className="mt-5 space-y-2.5 text-sm">
              <div className="flex items-baseline justify-between">
                <span className="text-stone">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-baseline justify-between text-rust">
                <span>Con transferencia (-20%)</span>
                <span className="font-semibold">{formatPrice(transferTotal)}</span>
              </div>
              <div className="flex items-baseline justify-between text-stone">
                <span>Envío</span>
                <span>{remaining > 0 ? "Calculado en el checkout" : "Gratis"}</span>
              </div>
            </div>

            <div className="mt-4 border-t border-line pt-4">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow">Total estimado</span>
                <span className="font-display text-2xl">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-right text-[11px] text-stone">
                Ahorrás {formatPrice(savings)} pagando por transferencia
              </p>
            </div>

            <Link href="/checkout" className="btn btn-primary mt-6 w-full">
              Ir al checkout <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <form
              className="mt-5"
              onSubmit={(event) => {
                event.preventDefault();
                const code = coupon.trim().toUpperCase();
                const match = resolveCoupon(code);
                if (match) {
                  saveCoupon(code);
                  setCouponMessage({ ok: true, text: `Cupón ${code} aplicado: ${match.label}. Ya queda cargado para el checkout.` });
                } else {
                  setCouponMessage({ ok: false, text: "Ese cupón no existe o venció. Revisá el código." });
                }
              }}
            >
              <label htmlFor="coupon" className="field-label">¿Tenés un cupón?</label>
              <div className="flex">
                <input
                  id="coupon"
                  value={coupon}
                  onChange={(event) => setCoupon(event.target.value)}
                  placeholder="Ingresá tu código"
                  className="field h-11 min-h-0 rounded-none uppercase"
                />
                <button type="submit" className="shrink-0 border border-l-0 border-ink bg-ink px-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-paper transition hover:bg-rust">
                  Aplicar
                </button>
              </div>
              {couponMessage && (
                <p className={cn("mt-2 flex items-start gap-1.5 text-[11px]", couponMessage.ok ? "text-ink" : "text-rust")}>
                  {couponMessage.ok && <CheckIcon className="mt-0.5 h-3 w-3 shrink-0" />}
                  {couponMessage.text}
                </p>
              )}
            </form>

            <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-[10px] uppercase tracking-[0.08em] text-stone">
              <PinIcon className="h-3.5 w-3.5" /> Retiro gratis en 4 locales de Mar del Plata
            </p>
            <a
              href={whatsappLink("Hola TRAZA, tengo una consulta sobre mi compra.")}
              target="_blank"
              rel="noreferrer"
              className="mt-2 block text-center text-[11px] text-stone underline underline-offset-4 hover:text-ink"
            >
              ¿Dudas? Escribinos por WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
