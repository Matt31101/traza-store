"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Order } from "@/lib/types";
import { loadOrders } from "@/lib/orders";
import { formatPrice, formatShortDate } from "@/lib/format";
import { ArrowRightIcon, PackageIcon } from "@/components/ui/icons";

const DEMO_IDS = ["TZ-9K2A1", "TZ-9G9D2"];

export function TrackingForm() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const sync = () => setOrders(loadOrders());
    sync();
    window.addEventListener("traza:orders", sync);
    return () => window.removeEventListener("traza:orders", sync);
  }, []);

  function search(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = code.trim().toUpperCase();
    if (value.length < 4) {
      setError("Ingresá el número de pedido completo. Ej: TZ-9K2A1.");
      return;
    }
    setError("");
    router.push(`/pedido?id=${encodeURIComponent(value)}`);
  }

  return (
    <div className="container-x py-10 md:py-16">
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow text-stone">Seguimiento</p>
        <h1 className="display-xl mt-3">¿Dónde está mi pedido?</h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone">
          Ingresá el número que te enviamos por email al confirmar la compra. Empieza con <strong className="text-ink">TZ-</strong>.
        </p>

        <form onSubmit={search} className="mt-8 flex border border-ink">
          <label htmlFor="order-code" className="sr-only">Número de pedido</label>
          <input
            id="order-code"
            value={code}
            onChange={(event) => {
              setCode(event.target.value.toUpperCase());
              setError("");
            }}
            placeholder="TZ-XXXXXXXX"
            autoComplete="off"
            spellCheck={false}
            className="h-12 w-full bg-transparent px-4 font-display text-lg tracking-[0.04em] placeholder:text-sm placeholder:font-sans placeholder:tracking-normal focus:outline-none"
          />
          <button type="submit" className="flex shrink-0 items-center gap-2 bg-ink px-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-paper transition hover:bg-rust">
            Buscar <ArrowRightIcon className="h-4 w-4" />
          </button>
        </form>
        {error && <p role="alert" className="mt-2 text-xs text-rust">{error}</p>}

        {orders.length > 0 && (
          <section className="mt-10">
            <h2 className="eyebrow text-stone">Tus pedidos en este dispositivo</h2>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {orders.map((order) => (
                <li key={order.id}>
                  <Link href={`/pedido?id=${encodeURIComponent(order.id)}`} className="flex items-center gap-4 py-3 transition hover:bg-paper-deep/40">
                    <PackageIcon className="h-5 w-5 shrink-0 text-stone" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{order.id}</p>
                      <p className="text-[11px] text-stone">{formatShortDate(order.createdAt)} · {order.items.length} productos</p>
                    </div>
                    <span className="text-sm">{formatPrice(order.total)}</span>
                    <ArrowRightIcon className="h-4 w-4 text-stone" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-10 border border-line p-5">
          <h2 className="eyebrow text-stone">Probar con un pedido de demostración</h2>
          <p className="mt-2 text-xs leading-relaxed text-stone">
            Como el checkout es simulado, podés ver el seguimiento con estos pedidos de ejemplo. Los datos que mostramos son ficticios.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {DEMO_IDS.map((id) => (
              <Link key={id} href={`/pedido?id=${encodeURIComponent(id)}`} className="border border-line px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] transition hover:border-ink">
                {id}
              </Link>
            ))}
          </div>
        </section>

        <p className="mt-8 text-xs text-stone">
          ¿No encontrás el número? Escribinos por{" "}
          <Link href="/contacto" className="underline underline-offset-4">contacto</Link> o por WhatsApp con el email que usaste para comprar.
        </p>
      </div>
    </div>
  );
}
