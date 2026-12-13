"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { OrderView } from "@/components/order/order-view";

export function OrderQuery() {
  const params = useSearchParams();
  const id = (params.get("id") ?? "").trim().toUpperCase();

  if (!id) {
    return (
      <div className="container-x py-16 md:py-24">
        <div className="mx-auto max-w-lg text-center">
          <p className="eyebrow text-stone">Pedidos</p>
          <h1 className="display-xl mt-3">Nos falta el número.</h1>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            Para ver el estado de un pedido ingresá el número que empieza con <strong className="text-ink">TZ-</strong>.
            También podés buscar entre los pedidos guardados en este dispositivo.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/seguimiento" className="btn btn-primary">Buscar mi pedido</Link>
            <Link href="/tienda" className="btn btn-secondary">Ver la tienda</Link>
          </div>
        </div>
      </div>
    );
  }

  return <OrderView id={id} />;
}
