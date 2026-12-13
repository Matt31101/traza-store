import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = {
  title: "Carrito",
  description: "Revisá tu selección de indumentaria TRAZA y completá la compra.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <CartView />;
}
