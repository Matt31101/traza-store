import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/contact-form";
import { site, stores, whatsappLink, siteUrl } from "@/lib/config";
import { PinIcon, WhatsappIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escribinos por WhatsApp, email o formulario. Atención de lunes a sábado de 10 a 20 en Mar del Plata.",
  alternates: { canonical: siteUrl("/contacto") },
};

export default function ContactPage() {
  return (
    <div className="container-x py-10 md:py-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow text-stone">Contacto</p>
          <h1 className="display-xl mt-3">Hablemos.</h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
            Respondemos de lunes a sábado de 10 a 20. Si es por un pedido, tené a mano el número que empieza con TZ-.
          </p>

          <div className="mt-8 space-y-3">
            <a href={whatsappLink("Hola TRAZA, quería hacer una consulta.")} target="_blank" rel="noreferrer" className="flex items-center gap-4 border border-line p-4 transition hover:border-ink">
              <WhatsappIcon className="h-5 w-5 shrink-0" />
              <div>
                <p className="text-sm font-medium">WhatsApp</p>
                <p className="text-xs text-stone">{site.whatsappDisplay} · respuesta inmediata en horario de local</p>
              </div>
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-4 border border-line p-4 transition hover:border-ink">
              <span className="grid h-5 w-5 shrink-0 place-items-center text-sm">@</span>
              <div>
                <p className="text-sm font-medium">Email</p>
                <p className="text-xs text-stone">{site.email} · respondemos en 24 h hábiles</p>
              </div>
            </a>
            <Link href="/locales" className="flex items-center gap-4 border border-line p-4 transition hover:border-ink">
              <PinIcon className="h-5 w-5 shrink-0" />
              <div>
                <p className="text-sm font-medium">Locales</p>
                <p className="text-xs text-stone">4 locales en {site.city} · {site.hours}</p>
              </div>
            </Link>
          </div>

          <div className="mt-8 border-t border-line pt-5">
            <p className="eyebrow text-stone">Mayoristas</p>
            <p className="mt-2 text-sm leading-relaxed text-stone">
              Para locales y revendedores: escribinos a {site.email} con el asunto «Mayorista» o por WhatsApp. Mínimo 12 unidades.
            </p>
          </div>
        </div>

        <div className="border border-line p-6 md:p-8">
          <h2 className="display-sm">Escribinos</h2>
          <p className="mt-1 text-xs text-stone">Todos los campos con * son obligatorios.</p>
          <div className="mt-5">
            <ContactForm />
          </div>
        </div>
      </div>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="eyebrow text-stone">Horarios por local</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stores.map((store) => (
            <div key={store.id} className="border border-line p-4">
              <p className="font-display text-base tracking-tight">{store.name}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.08em] text-rust">{store.line}</p>
              <p className="mt-2 text-xs text-stone">{store.hours}</p>
              <p className="text-xs text-stone">{store.phone}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
