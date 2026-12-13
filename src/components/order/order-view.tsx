"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Order, OrderStatus } from "@/lib/types";
import { getOrder } from "@/lib/orders";
import { commerce, whatsappLink } from "@/lib/config";
import { cn, formatDate, formatPrice } from "@/lib/format";
import { CheckIcon, PinIcon, TruckIcon, WhatsappIcon } from "@/components/ui/icons";

const STATUS_LABEL: Record<OrderStatus, string> = {
  pendiente: "Pendiente de pago",
  pagado: "Pago confirmado",
  preparando: "En preparación",
  enviado: "En camino",
  entregado: "Entregado",
};

const STATUS_ORDER: OrderStatus[] = ["pendiente", "pagado", "preparando", "enviado", "entregado"];

const PAYMENT_LABEL: Record<Order["payment"], string> = {
  transferencia: "Transferencia bancaria",
  mercadopago: "Mercado Pago",
  gocuotas: "GOcuotas",
};

export function OrderView({ id }: { id: string }) {
  const [state, setState] = useState<{ order: Order; demo: boolean } | undefined | null>(null);

  useEffect(() => {
    setState(getOrder(id));
    const onUpdate = () => setState(getOrder(id));
    window.addEventListener("traza:orders", onUpdate);
    return () => window.removeEventListener("traza:orders", onUpdate);
  }, [id]);

  if (state === null) {
    return (
      <div className="container-x py-20">
        <div className="h-8 w-56 animate-pulse bg-paper-deep" />
      </div>
    );
  }

  if (!state) {
    return (
      <div className="container-x py-16 md:py-24">
        <div className="mx-auto max-w-lg text-center">
          <p className="eyebrow text-stone">Pedido {id}</p>
          <h1 className="display-xl mt-3">No lo encontramos.</h1>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            Buscamos el pedido en este dispositivo y no aparece. Revisá el número o escribinos por WhatsApp con tu email y te lo buscamos nosotros.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/seguimiento" className="btn btn-primary">Buscar otro pedido</Link>
            <a href={whatsappLink(`Hola TRAZA, no encuentro mi pedido ${id}.`)} target="_blank" rel="noreferrer" className="btn btn-secondary">
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  const { order, demo } = state;
  const currentIndex = STATUS_ORDER.indexOf(order.status);
  const isTransferPending = order.payment === "transferencia" && order.status === "pendiente";

  return (
    <div className="container-x py-8 md:py-12">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="eyebrow text-stone">Pedido</p>
          <h1 className="display-lg mt-2">{order.id}</h1>
          <p className="mt-2 text-xs text-stone">Creado el {formatDate(order.createdAt)} · {order.items.reduce((total, line) => total + line.qty, 0)} artículos</p>
        </div>
        <span
          className={cn(
            "px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em]",
            order.status === "entregado" ? "bg-ink text-paper" : "border border-ink",
          )}
        >
          {STATUS_LABEL[order.status]}
        </span>
      </div>

      {demo && (
        <p className="mt-4 border border-line bg-paper-deep/50 px-4 py-3 text-[11px] leading-relaxed text-stone">
          Estás viendo un pedido de demostración con datos ficticios. Los pedidos reales se guardan en este navegador al completar el checkout.
        </p>
      )}

      {isTransferPending && (
        <div className="mt-6 border border-rust/40 bg-rust/5 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-rust">Falta tu transferencia</p>
          <p className="mt-2 text-sm text-stone">
            Reservamos el stock por 24 h. Transferí <strong className="text-ink">{formatPrice(order.total)}</strong> a:
          </p>
          <dl className="mt-3 grid gap-1 text-sm">
            <div className="flex gap-2"><dt className="text-stone">Alias:</dt><dd className="font-semibold">{commerce.transferAlias}</dd></div>
            <div className="flex gap-2"><dt className="text-stone">CBU:</dt><dd className="font-semibold">{commerce.transferCbu}</dd></div>
            <div className="flex gap-2"><dt className="text-stone">Titular:</dt><dd>{commerce.brand} Indumentaria S.R.L.</dd></div>
          </dl>
          <a
            href={whatsappLink(`Hola TRAZA, envío el comprobante del pedido ${order.id}.`)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary mt-4"
          >
            <WhatsappIcon className="h-4 w-4" /> Enviar comprobante
          </a>
        </div>
      )}

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div>
          <section aria-labelledby="order-progress">
            <h2 id="order-progress" className="display-sm">Seguimiento</h2>
            <ol className="mt-5 space-y-0">
              {STATUS_ORDER.map((status, index) => {
                const done = index <= currentIndex;
                const current = index === currentIndex;
                return (
                  <li key={status} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span
                        className={cn(
                          "grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[10px]",
                          done ? "border-ink bg-ink text-paper" : "border-line text-stone",
                        )}
                      >
                        {done ? <CheckIcon className="h-3.5 w-3.5" /> : index + 1}
                      </span>
                      {index < STATUS_ORDER.length - 1 && <span className={cn("my-1 h-10 w-px", index < currentIndex ? "bg-ink" : "bg-line")} />}
                    </div>
                    <div className="pb-5">
                      <p className={cn("text-sm font-medium", !done && "text-stone")}>{STATUS_LABEL[status]}</p>
                      <p className="mt-0.5 text-[11px] text-stone">
                        {current
                          ? status === "pendiente"
                            ? "Esperando la acreditación del pago."
                            : status === "enviado"
                              ? "Tu pedido está en manos de Andreani."
                              : "Este es el estado actual de tu pedido."
                          : done
                            ? "Completado."
                            : "Pendiente."}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section aria-labelledby="order-items" className="mt-6 border-t border-line pt-6">
            <h2 id="order-items" className="display-sm">Productos</h2>
            <ul className="mt-4 divide-y divide-line">
              {order.items.map((line) => (
                <li key={line.variantId} className="flex gap-4 py-4">
                  <div className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden bg-paper-deep">
                    <Image src={line.image} alt={line.name} fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <Link href={`/producto/${line.productSlug}`} className="font-display text-sm tracking-tight">{line.name}</Link>
                    <p className="mt-1 text-xs text-stone">{line.colorName} · Talle {line.size} · x{line.qty}</p>
                  </div>
                  <p className="text-sm">{formatPrice(line.price * line.qty)}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="border border-line p-5">
            <h2 className="eyebrow">Resumen</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-stone">Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
              {order.discount > 0 && (
                <div className="flex justify-between text-rust"><span>Descuento</span><span>-{formatPrice(order.discount)}</span></div>
              )}
              <div className="flex justify-between"><span className="text-stone">Envío</span><span>{order.shippingCost === 0 ? "Gratis" : formatPrice(order.shippingCost)}</span></div>
              <div className="flex items-baseline justify-between border-t border-line pt-3">
                <span className="font-medium">Total</span>
                <span className="font-display text-2xl">{formatPrice(order.total)}</span>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-stone">Pagado con {PAYMENT_LABEL[order.payment]}.</p>
          </div>

          <div className="border border-line p-5">
            <h2 className="eyebrow">Entrega</h2>
            <p className="mt-3 flex items-start gap-2 text-sm">
              {order.shippingMethod === "retiro" ? <PinIcon className="mt-0.5 h-4 w-4 shrink-0" /> : <TruckIcon className="mt-0.5 h-4 w-4 shrink-0" />}
              <span>
                {order.shippingMethod === "retiro" ? "Retiro en local" : "Envío a domicilio"}
                <br />
                <span className="text-xs text-stone">
                  {order.storeName && <>{order.storeName}<br /></>}
                  {order.address}
                  <br />
                  {order.city}, {order.province} {order.postalCode}
                </span>
              </span>
            </p>
          </div>

          <div className="border border-line p-5">
            <h2 className="eyebrow">Contacto</h2>
            <p className="mt-3 text-sm">{order.customer.firstName} {order.customer.lastName}</p>
            <p className="text-xs text-stone">{order.customer.email}</p>
            <p className="text-xs text-stone">{order.customer.phone}</p>
            <a href={whatsappLink(`Hola TRAZA, escribo por el pedido ${order.id}.`)} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 border border-line py-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] transition hover:border-ink">
              <WhatsappIcon className="h-4 w-4" /> Consultar por WhatsApp
            </a>
          </div>

          <Link href="/tienda" className="btn btn-secondary w-full">Seguir comprando</Link>
        </aside>
      </div>
    </div>
  );
}
