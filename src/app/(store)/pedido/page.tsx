import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderQuery } from "@/components/order/order-query";

export const metadata: Metadata = {
  title: "Tu pedido",
  description: "Seguimiento del pedido en TRAZA.",
  robots: { index: false, follow: false },
};

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="container-x py-20">
          <div className="h-8 w-56 animate-pulse bg-paper-deep" />
          <h1 className="sr-only">Nos falta el número.</h1>
        </div>
      }
    >
      <OrderQuery />
    </Suspense>
  );
}
