import type { Metadata } from "next";
import Link from "next/link";
import { commerce, whatsappLink, siteUrl } from "@/lib/config";
import { formatPrice } from "@/lib/format";
import { ArrowRightIcon, TruckIcon, WhatsappIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Envíos",
  description: "Envíos a todo el país con Andreani. Envío gratis desde $200.000 y retiro sin costo en 4 locales de Mar del Plata.",
  alternates: { canonical: siteUrl("/envios") },
};

const zones = [
  { zone: "Mar del Plata", eta: "24 a 48 h", price: "$4.900" },
  { zone: "CABA", eta: "2 a 4 días hábiles", price: "$6.900" },
  { zone: "GBA", eta: "3 a 5 días hábiles", price: "$8.900" },
  { zone: "Centro y Cuyo", eta: "4 a 6 días hábiles", price: "$10.900" },
  { zone: "Norte y Litoral", eta: "5 a 7 días hábiles", price: "$12.900" },
  { zone: "Patagonia", eta: "5 a 8 días hábiles", price: "$13.900" },
];

export default function ShippingPage() {
  return (
    <div className="container-x py-10 md:py-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-16">
        <article className="max-w-3xl">
          <p className="eyebrow text-stone">Envíos</p>
          <h1 className="display-xl mt-3">De nuestro local a tu puerta.</h1>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            Despachamos todos los días hábiles con Andreani. Cada pedido sale embalado en bolsa compostable y con número de seguimiento.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { title: "Envío gratis", text: `En compras desde ${formatPrice(commerce.freeShippingFrom)}.` },
              { title: "Retiro en local", text: "Gratis en 4 locales. Listo en 24 h." },
              { title: "Seguimiento", text: "Te enviamos el código por email y WhatsApp." },
            ].map((item) => (
              <div key={item.title} className="border border-line p-4">
                <TruckIcon className="h-5 w-5" />
                <p className="mt-3 font-display text-sm tracking-tight">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-stone">{item.text}</p>
              </div>
            ))}
          </div>

          <h2 className="display-sm mt-10">Costos y plazos</h2>
          <p className="mt-2 text-sm text-stone">
            El costo se calcula en el checkout según tu código postal. Estos son los valores de referencia.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-ink text-left">
                  <th className="py-2.5 pr-4 text-[10px] font-semibold uppercase tracking-[0.1em]">Zona</th>
                  <th className="py-2.5 pr-4 text-[10px] font-semibold uppercase tracking-[0.1em]">Plazo estimado</th>
                  <th className="py-2.5 text-right text-[10px] font-semibold uppercase tracking-[0.1em]">Costo</th>
                </tr>
              </thead>
              <tbody>
                {zones.map((row) => (
                  <tr key={row.zone} className="border-b border-line">
                    <td className="py-3 pr-4">{row.zone}</td>
                    <td className="py-3 pr-4 text-stone">{row.eta}</td>
                    <td className="py-3 text-right">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-stone">
            Los plazos se cuentan en días hábiles desde la confirmación del pago. En fechas de alta demanda pueden extenderse 24 a 48 h.
          </p>

          <h2 className="display-sm mt-10">Retiro en local</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone">
            Elegí «Retiro en local» en el checkout, seleccioná el local y esperá el email de «Listo para retirar». No tiene costo y podés probarte ahí mismo. Traé DNI o el número de pedido.
          </p>
          <Link href="/locales" className="inline-flex min-h-6 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4">
            Ver los 4 locales <ArrowRightIcon className="h-4 w-4" />
          </Link>

          <h2 className="display-sm mt-10">Seguimiento</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone">
            Cuando tu pedido sale, te enviamos el número de seguimiento por email. También podés consultarlo en{" "}
            <Link href="/seguimiento" className="underline underline-offset-4 hover:text-ink">Seguí tu pedido</Link>. Si pasaron 48 h desde el despacho y no hay movimiento, escribinos y lo revisamos.
          </p>

          <div className="mt-10 border-t border-line pt-6">
            <p className="text-xs leading-relaxed text-stone">
              ¿Compraste para regalo? En el checkout podés dejar una nota y no incluimos precios en el paquete.
            </p>
          </div>
        </article>

        <aside className="lg:pt-20">
          <div className="border border-line p-5 lg:sticky lg:top-24">
            <p className="eyebrow text-stone">¿Dudas con tu envío?</p>
            <p className="mt-2 text-sm text-stone">Escribinos con tu número de pedido y te respondemos al toque.</p>
            <a href={whatsappLink("Hola TRAZA, tengo una consulta sobre un envío.")} target="_blank" rel="noreferrer" className="btn btn-primary mt-4 w-full">
              <WhatsappIcon className="h-4 w-4" /> WhatsApp
            </a>
            <Link href="/faq" className="btn btn-secondary mt-2 w-full">Preguntas frecuentes</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
