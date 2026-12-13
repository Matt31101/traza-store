import type { Metadata } from "next";
import Link from "next/link";
import { commerce, whatsappLink, siteUrl } from "@/lib/config";
import { WhatsappIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Cambios y devoluciones",
  description: "Primer cambio sin cargo dentro de los 30 días. Cómo cambiar o devolver una prenda TRAZA paso a paso.",
  alternates: { canonical: siteUrl("/cambios-y-devoluciones") },
};

const steps = [
  {
    title: "Escribinos",
    text: "Mandanos un WhatsApp o un email con tu número de pedido y qué querés cambiar (talle, color o devolución).",
  },
  {
    title: "Elegí cómo",
    text: "Retiro en cualquiera de los 4 locales o envío puerta a puerta. El primer cambio es sin cargo a todo el país.",
  },
  {
    title: "Prepará la prenda",
    text: "Tiene que estar sin uso, con etiqueta y en su embalaje original. Si la usaste, no podemos cambiarla.",
  },
  {
    title: "Recibí tu cambio",
    text: "Apenas llega la revisamos y despachamos el nuevo talle. Si no hay stock, te damos crédito o devolvemos el dinero.",
  },
];

export default function ReturnsPage() {
  return (
    <div className="container-x py-10 md:py-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-16">
        <article className="max-w-3xl">
          <p className="eyebrow text-stone">Cambios y devoluciones</p>
          <h1 className="display-xl mt-3">Si no te queda, lo resolvemos.</h1>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            Tenés {commerce.returnDays} días desde que recibís el pedido. El primer cambio es sin cargo en todo el país. Así de simple.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {steps.map((step, index) => (
              <div key={step.title} className="border border-line p-5">
                <p className="font-display text-3xl text-line">0{index + 1}</p>
                <h2 className="mt-2 font-display text-lg leading-none tracking-tight">{step.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-stone">{step.text}</p>
              </div>
            ))}
          </div>

          <h2 className="display-sm mt-10">Condiciones</h2>
          <ul className="mt-3 space-y-2 text-sm text-stone">
            <li>· La prenda debe estar sin uso, sin lavar y con la etiqueta original.</li>
            <li>· El plazo corre desde la recepción del pedido o desde el retiro en local.</li>
            <li>· El primer cambio es gratis. Los siguientes tienen costo de envío.</li>
            <li>· Si el producto tiene una falla, cubrimos todos los costos.</li>
            <li>· En compras con transferencia, la devolución se hace por transferencia dentro de los 10 días hábiles.</li>
          </ul>

          <h2 className="display-sm mt-10">Devolución del dinero</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone">
            Si elegís devolución en lugar de cambio, te acreditamos el importe por el mismo medio de pago. Con Mercado Pago puede tardar hasta 10 días hábiles según el banco. Con transferencia, te pedimos el CBU y lo hacemos dentro de los 10 días hábiles.
          </p>

          <h2 className="display-sm mt-10">Botón de arrepentimiento</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone">
            Si compraste online, podés arrepentirte dentro de los 10 días corridos desde la recepción, sin costo y sin justificar. Escribinos y coordinamos el retiro. Ver{" "}
            <Link href="/legales#arrepentimiento" className="underline underline-offset-4 hover:text-ink">
              botón de arrepentimiento en los términos legales
            </Link>.
          </p>
        </article>

        <aside className="lg:pt-20">
          <div className="border border-line p-5 lg:sticky lg:top-24">
            <p className="eyebrow text-stone">Iniciar un cambio</p>
            <p className="mt-2 text-sm text-stone">Tené a mano el número de pedido (TZ-XXXXXX).</p>
            <a href={whatsappLink("Hola TRAZA, quiero hacer un cambio. Mi número de pedido es …")} target="_blank" rel="noreferrer" className="btn btn-primary mt-4 w-full">
              <WhatsappIcon className="h-4 w-4" /> WhatsApp
            </a>
            <Link href="/contacto" className="btn btn-secondary mt-2 w-full">Formulario de contacto</Link>
            <p className="mt-4 text-[11px] leading-relaxed text-stone">
              Atención de lunes a sábado, 10 a 20 h. Respondemos dentro de las próximas 24 h hábiles.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
