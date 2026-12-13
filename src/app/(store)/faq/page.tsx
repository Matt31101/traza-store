import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { whatsappLink, siteUrl } from "@/lib/config";
import { ChevronDownIcon, WhatsappIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Pagos, transferencia, cuotas, envíos, cambios, talles y stock. Todas las respuestas sobre comprar en TRAZA.",
  alternates: { canonical: siteUrl("/faq") },
};

const faqs = [
  {
    q: "¿Cómo pago mi compra?",
    a: "Podés pagar por Mercado Pago (tarjeta de crédito, débito o dinero en cuenta), transferencia bancaria o GOcuotas. En el checkout elegís el medio y ves el total actualizado antes de confirmar.",
    group: "Pagos",
  },
  {
    q: "¿Cómo funciona el 20% OFF por transferencia?",
    a: "Si elegís transferencia bancaria, el descuento del 20% se aplica automáticamente sobre el subtotal. Al confirmar el pedido te mostramos el alias y el CBU, y reservamos el stock por 24 h hasta que acreditemos el pago.",
    group: "Pagos",
  },
  {
    q: "¿Cuántas cuotas puedo pagar?",
    a: "Con Mercado Pago tenés 3 y 6 cuotas sin interés en compras desde $30.000. También podés usar GOcuotas con tarjeta de débito o crédito. Las promociones bancarias dependen de cada banco y se muestran en el checkout.",
    group: "Pagos",
  },
  {
    q: "¿Hacen factura A?",
    a: "Sí. En el checkout podés dejar una nota con los datos de facturación o escribirnos después de comprar. Emitimos factura B por defecto y factura A si la solicitás con CUIT.",
    group: "Pagos",
  },
  {
    q: "¿Cuánto tarda el envío?",
    a: "En Mar del Plata, 24 a 48 h. CABA, 2 a 4 días hábiles. GBA, 3 a 5. Centro y Cuyo, 4 a 6. Norte y Litoral, 5 a 7. Patagonia, 5 a 8. Los plazos corren desde la confirmación del pago.",
    group: "Envíos",
  },
  {
    q: "¿El envío es gratis?",
    a: "Sí, en compras desde $200.000 a todo el país. Por debajo de ese monto el costo depende de tu código postal y se calcula en el checkout. El retiro en cualquiera de los 4 locales de Mar del Plata siempre es gratis.",
    group: "Envíos",
  },
  {
    q: "¿Puedo retirar en local?",
    a: "Sí. Elegí «Retiro en local» en el checkout, seleccioná el local y esperá el email de «Listo para retirar». Traé DNI o el número de pedido. Podés probarte ahí mismo.",
    group: "Envíos",
  },
  {
    q: "¿Puedo cambiar una prenda?",
    a: "Sí, dentro de los 30 días y con la etiqueta puesta. El primer cambio es sin cargo en todo el país. Podés cambiarlo en cualquier local o coordinar un envío. Ver la página de cambios para el paso a paso.",
    group: "Cambios",
  },
  {
    q: "¿Y si la prenda tiene una falla?",
    a: "Cubrimos todos los costos. Escribinos con una foto y el número de pedido y lo resolvemos: cambio por otra unidad o devolución del dinero.",
    group: "Cambios",
  },
  {
    q: "¿Cómo sé qué talle pedir?",
    a: "En la guía de talles están las medidas reales de cada prenda y el calce de cada modelo. Si seguís con dudas, escribinos con tu altura y contextura y te recomendamos el talle.",
    group: "Talles y stock",
  },
  {
    q: "¿El stock que muestra la web es real?",
    a: "Sí. El stock se descuenta con cada compra. Si una variante aparece agotada es porque no quedan unidades en ese talle y color. Cuando reponemos, se actualiza automáticamente.",
    group: "Talles y stock",
  },
  {
    q: "¿Hacen ventas mayoristas?",
    a: "Sí, para locales y revendedores con un mínimo de 12 unidades. Escribinos por WhatsApp o al email con el asunto «Mayorista» y te pasamos la lista y los precios.",
    group: "Talles y stock",
  },
];

const groups = ["Pagos", "Envíos", "Cambios", "Talles y stock"];

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }}
      />
      <div className="container-x py-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_300px] lg:gap-16">
          <div className="max-w-3xl">
            <p className="eyebrow text-stone">Preguntas frecuentes</p>
            <h1 className="display-xl mt-3">Todo claro antes de comprar.</h1>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              Si tu pregunta no está acá, escribinos por WhatsApp. Respondemos de lunes a sábado de 10 a 20.
            </p>

            {groups.map((group) => (
              <section key={group} className="mt-10">
                <h2 className="eyebrow text-stone">{group}</h2>
                <div className="mt-3 divide-y divide-line border-y border-line">
                  {faqs
                    .filter((faq) => faq.group === group)
                    .map((faq) => (
                      <details key={faq.q} className="group">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
                          {faq.q}
                          <ChevronDownIcon className="h-4 w-4 shrink-0 transition group-open:rotate-180" />
                        </summary>
                        <p className="pb-5 pr-8 text-sm leading-relaxed text-stone">{faq.a}</p>
                      </details>
                    ))}
                </div>
              </section>
            ))}
          </div>

          <aside className="lg:pt-20">
            <div className="border border-line p-5 lg:sticky lg:top-24">
              <p className="eyebrow text-stone">Seguimos por acá</p>
              <p className="mt-2 text-sm text-stone">Una persona real te responde en horario de local.</p>
              <a href={whatsappLink("Hola TRAZA, tengo una consulta.")} target="_blank" rel="noreferrer" className="btn btn-primary mt-4 w-full">
                <WhatsappIcon className="h-4 w-4" /> WhatsApp
              </a>
              <Link href="/contacto" className="btn btn-secondary mt-2 w-full">Formulario</Link>
              <div className="mt-5 space-y-2 border-t border-line pt-4 text-xs text-stone">
                <Link href="/envios" className="block underline underline-offset-4 hover:text-ink">Envíos y plazos</Link>
                <Link href="/cambios-y-devoluciones" className="block underline underline-offset-4 hover:text-ink">Cambios y devoluciones</Link>
                <Link href="/guia-de-talles" className="block underline underline-offset-4 hover:text-ink">Guía de talles</Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
