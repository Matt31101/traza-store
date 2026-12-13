import type { Metadata } from "next";
import Link from "next/link";
import { site, siteUrl } from "@/lib/config";

export const metadata: Metadata = {
  title: "Términos y privacidad",
  description: "Términos y condiciones, política de privacidad y botón de arrepentimiento de TRAZA.",
  alternates: { canonical: siteUrl("/legales") },
  robots: { index: true, follow: true },
};

export default function LegalPage() {
  return (
    <div className="container-x py-10 md:py-14">
      <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
        <aside>
          <p className="eyebrow text-stone">Legales</p>
          <nav aria-label="Contenido legal" className="mt-4 space-y-2 border-l border-line pl-4 text-sm">
            <a href="#terminos" className="block text-stone transition hover:text-ink">Términos y condiciones</a>
            <a href="#privacidad" className="block text-stone transition hover:text-ink">Política de privacidad</a>
            <a href="#arrepentimiento" className="block text-stone transition hover:text-ink">Botón de arrepentimiento</a>
            <a href="#defensa" className="block text-stone transition hover:text-ink">Defensa del consumidor</a>
          </nav>
        </aside>

        <article className="max-w-3xl">
          <h1 className="display-xl">La letra chica, clara.</h1>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            Este sitio es una demostración de tienda online. La razón social, CUIT y dirección son datos de ejemplo y deben reemplazarse antes de publicar.
          </p>

          <section id="terminos" className="mt-10 scroll-mt-24">
            <h2 className="display-sm">Términos y condiciones</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-stone">
              <p>
                El uso de este sitio implica aceptar estos términos. La compra se perfecciona cuando confirmás el pedido y se acredita el pago. Los precios están expresados en pesos argentinos e incluyen IVA.
              </p>
              <p>
                Las imágenes son ilustrativas. El color puede variar según la pantalla. Las medidas de la guía de talles pueden tener una tolerancia de ±1 cm por costura.
              </p>
              <p>
                Los pedidos se reservan por 24 h en caso de transferencia. Si el pago no se acredita en ese plazo, el stock vuelve a estar disponible. Ante un error evidente de precio o stock, nos comunicamos antes de despachar y podés cancelar sin costo.
              </p>
              <p>
                {site.legalName} · CUIT {site.cuit} · {site.address} · {site.email}.
              </p>
            </div>
          </section>

          <section id="privacidad" className="mt-10 scroll-mt-24">
            <h2 className="display-sm">Política de privacidad</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-stone">
              <p>
                Recolectamos solo los datos necesarios para procesar tu compra: nombre, email, teléfono, DNI y dirección de envío. No vendemos ni cedemos tus datos a terceros ajenos a la operación.
              </p>
              <p>
                Usamos cookies propias para recordar el carrito y la sesión, y cookies de medición solo si aceptás el aviso correspondiente. Podés rechazarlas y navegar igual.
              </p>
              <p>
                Podés pedir acceso, rectificación o eliminación de tus datos escribiendo a {site.email}. Respondemos dentro de los 30 días.
              </p>
              <p>
                Los pagos se procesan a través de Mercado Pago y GOcuotas. No almacenamos números de tarjeta ni códigos de seguridad en nuestros servidores.
              </p>
            </div>
          </section>

          <section id="arrepentimiento" className="mt-10 scroll-mt-24">
            <h2 className="display-sm">Botón de arrepentimiento</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-stone">
              <p>
                Si compraste online, tenés derecho a arrepentirte dentro de los 10 días corridos desde la recepción del producto, sin costo y sin necesidad de justificar la decisión.
              </p>
              <p>
                Para ejercerlo, escribinos a {site.email} con el asunto «Arrepentimiento» y tu número de pedido. Coordinamos el retiro del producto sin cargo y te devolvemos el importe por el mismo medio de pago.
              </p>
              <p>
                El producto debe estar sin uso y con su embalaje original. El plazo de reintegro es de hasta 10 días hábiles desde la recepción de la devolución.
              </p>
              <Link href="/contacto" className="btn btn-primary mt-4">Iniciar el trámite</Link>
            </div>
          </section>

          <section id="defensa" className="mt-10 scroll-mt-24">
            <h2 className="display-sm">Defensa del consumidor</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-stone">
              <p>
                Ante cualquier reclamo, podés contactarnos primero y lo resolvemos. Si no quedás conforme, podés acudir a Defensa del Consumidor de la Provincia de Buenos Aires o a la Ventanilla Única Federal.
              </p>
              <ul className="space-y-1">
                <li>
                  <a href="https://www.argentina.gob.ar/produccion/defensadelconsumidor" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-ink">
                    Defensa del Consumidor — Argentina.gob.ar
                  </a>
                </li>
                <li>
                  <a href="https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-ink">
                    Formulario de reclamo
                  </a>
                </li>
              </ul>
              <p className="text-xs">
                Última actualización: diciembre de 2026.
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
