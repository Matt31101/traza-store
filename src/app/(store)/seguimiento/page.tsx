import type { Metadata } from "next";
import { siteUrl } from "@/lib/config";
import { TrackingForm } from "@/components/order/tracking-form";

export const metadata: Metadata = {
  title: "Seguí tu pedido",
  description: "Consultá el estado de tu pedido de TRAZA con el número que te enviamos por email.",
  alternates: { canonical: siteUrl("/seguimiento") },
};

export default function TrackingPage() {
  return <TrackingForm />;
}
