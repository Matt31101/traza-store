"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/lib/cart-context";
import { commerce } from "@/lib/config";
import { cn, formatPrice, transferPrice } from "@/lib/format";
import { CloseIcon, MinusIcon, PlusIcon, TrashIcon } from "@/components/ui/icons";

export function CartDrawer() {
  const { items, count, subtotal, isOpen, closeCart, updateQty, removeItem } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const remaining = Math.max(0, commerce.freeShippingFrom - subtotal);
  const progress = Math.min(100, (subtotal / commerce.freeShippingFrom) * 100);

  return (
    <div className="fixed inset-0 z-[85] flex justify-end" role="dialog" aria-modal="true" aria-label="Carrito de compras">
      <button type="button" aria-label="Cerrar carrito" className="absolute inset-0 bg-night/70 backdrop-blur-[2px] animate-fade-in" onClick={closeCart} />
      <aside className="relative flex h-full w-full max-w-[440px] flex-col border-l border-line bg-paper animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-line px-5 py-4 md:px-6">
          <p className="font-display text-xl tracking-tight">Tu carrito {count > 0 && <span className="text-stone">({count})</span>}</p>
          <button ref={closeRef} type="button" onClick={closeCart} aria-label="Cerrar carrito" className="-mr-2 p-2 transition hover:text-rust">
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="display-sm">Todavía está vacío</p>
            <p className="mt-3 max-w-[260px] text-sm text-stone">Sumá una remera, un jean o la campera que venías mirando.</p>
            <Link href="/tienda" onClick={closeCart} className="btn btn-primary mt-6">
              Ver la tienda
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-line px-5 py-4 md:px-6">
              <p className="text-xs">
                {remaining > 0 ? (
                  <>Te faltan <strong className="font-semibold">{formatPrice(remaining)}</strong> para el envío gratis.</>
                ) : (
                  <span className="font-semibold uppercase tracking-[0.08em] text-rust">Tenés envío gratis ✓</span>
                )}
              </p>
              <div className="mt-2 h-[3px] w-full bg-line" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Progreso hacia envío gratis">
                <div className="h-full bg-ink transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="flex-1 overflow-y-auto px-5 md:px-6">
              {items.map((line) => (
                <li key={line.variantId} className="flex gap-4 border-b border-line py-5">
                  <Link href={`/producto/${line.productSlug}`} onClick={closeCart} className="relative aspect-[4/5] w-[84px] shrink-0 overflow-hidden bg-paper-deep">
                    <Image src={line.image} alt={line.name} fill sizes="84px" className="object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link href={`/producto/${line.productSlug}`} onClick={closeCart} className="font-display text-sm tracking-tight">
                          {line.name}
                        </Link>
                        <p className="mt-1 text-xs text-stone">
                          {line.colorName} · Talle {line.size}
                        </p>
                      </div>
                      <button type="button" onClick={() => removeItem(line.variantId)} aria-label={`Quitar ${line.name}`} className="p-1 text-stone transition hover:text-rust">
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                      <div className="flex h-8 items-center border border-line">
                        <button type="button" onClick={() => updateQty(line.variantId, line.qty - 1)} aria-label="Restar una unidad" className="grid h-full w-8 place-items-center transition hover:bg-paper-deep">
                          <MinusIcon className="h-3 w-3" />
                        </button>
                        <span className="grid h-full w-8 place-items-center text-xs" aria-live="polite">{line.qty}</span>
                        <button type="button" onClick={() => updateQty(line.variantId, line.qty + 1)} disabled={line.qty >= line.maxQty} aria-label="Sumar una unidad" className="grid h-full w-8 place-items-center transition hover:bg-paper-deep disabled:opacity-30">
                          <PlusIcon className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-sm">{formatPrice(line.price * line.qty)}</p>
                        <p className="text-[10px] uppercase tracking-[0.08em] text-rust">{formatPrice(transferPrice(line.price) * line.qty)} c/ transf.</p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-line px-5 pb-5 pt-4 md:px-6 safe-bottom">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow text-stone">Subtotal</span>
                <span className="font-display text-xl">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-2 text-right text-xs text-rust">
                {formatPrice(transferPrice(subtotal))} con transferencia (-20%)
              </p>
              <div className="mt-4 grid gap-2">
                <Link href="/checkout" onClick={closeCart} className="btn btn-primary w-full">
                  Ir a pagar
                </Link>
                <Link href="/carrito" onClick={closeCart} className="btn btn-secondary w-full">
                  Ver carrito
                </Link>
              </div>
              <p className={cn("mt-3 text-center text-[10px] uppercase tracking-[0.1em] text-stone")}>
                Envío calculado en el checkout · Cambios sin cargo
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
