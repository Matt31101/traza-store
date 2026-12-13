import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { storesJsonLd } from "@/lib/seo";
import { stores, site, whatsappLink, siteUrl } from "@/lib/config";
import { ArrowUpRightIcon, PinIcon, WhatsappIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Locales",
  description: "Conocé los 4 locales de TRAZA en Mar del Plata. Retiro gratis, probadores y atención personalizada.",
  alternates: { canonical: siteUrl("/locales") },
};

export default function StoresPage() {
  return (
    <>
      <JsonLd data={storesJsonLd()} />
      <div className="container-x py-10 md:py-14">
        <header className="max-w-2xl">
          <p className="eyebrow text-stone">Locales</p>
          <h1 className="display-xl mt-3">Cuatro puertas abiertas.</h1>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            En {site.city}, todos los días de 10 a 20. Podés probarte, cambiar una prenda o retirar tu pedido online sin costo.
          </p>
        </header>

        <div className="mt-10 space-y-4 md:mt-14">
          {stores.map((store, index) => (
            <article key={store.id} className="grid overflow-hidden border border-line md:grid-cols-[0.9fr_1.1fr]">
              <div className="relative aspect-[16/10] bg-paper-deep md:aspect-auto md:min-h-[280px]">
                <Image
                  src={store.image}
                  alt={`Local TRAZA en ${store.address}`}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 bg-paper px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em]">
                  Local {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-col justify-between p-6 md:p-8">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="display-sm">{store.name}</h2>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-rust">{store.line}</p>
                    </div>
                    {store.pickup && (
                      <span className="border border-line px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.1em]">
                        Retiro online
                      </span>
                    )}
                  </div>
                  <dl className="mt-5 space-y-2 text-sm">
                    <div className="flex gap-2">
                      <dt className="sr-only">Dirección</dt>
                      <dd className="flex items-start gap-2 text-stone">
                        <PinIcon className="mt-0.5 h-4 w-4 shrink-0" />
                        {store.address}, {store.city}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-stone">Horarios:</dt>
                      <dd>{store.hours}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-stone">Teléfono:</dt>
                      <dd>{store.phone}</dd>
                    </div>
                  </dl>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <a href={store.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-secondary flex-1 gap-2 sm:flex-none">
                    Cómo llegar <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                  <a href={whatsappLink(`Hola TRAZA, quiero consultar por el local de ${store.address}.`)} target="_blank" rel="noreferrer" className="btn btn-primary flex-1 gap-2 sm:flex-none">
                    <WhatsappIcon className="h-4 w-4" /> Escribir
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-12 grid gap-6 border border-line p-6 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <h2 className="display-sm">¿Compraste online y querés retirar?</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone">
              Elegí «Retiro en local» en el checkout, seleccioná el local y esperá el email de «Listo para retirar». Traé tu DNI o el número de pedido.
            </p>
          </div>
          <Link href="/tienda" className="btn btn-primary w-full md:w-auto">Ir a la tienda</Link>
        </section>
      </div>
    </>
  );
}
