import type { Metadata } from "next";
import Link from "next/link";
import { helpLinks, whatsappLink, siteUrl } from "@/lib/config";
import { ArrowRightIcon, WhatsappIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Ayuda",
  description: "Envíos, cambios, guía de talles y preguntas frecuentes de TRAZA. Todo lo que necesitás para comprar tranquilo.",
  alternates: { canonical: siteUrl("/ayuda") },
};

const topics = [
  {
    title: "Envíos",
    text: "Plazos, costos por zona, envío gratis y seguimiento de Andreani.",
    href: "/envios",
  },
  {
    title: "Cambios y devoluciones",
    text: "Primer cambio sin cargo, 30 días y cómo hacerlo paso a paso.",
    href: "/cambios-y-devoluciones",
  },
  {
    title: "Guía de talles",
    text: "Medidas reales de cada prenda, calces y equivalencias.",
    href: "/guia-de-talles",
  },
  {
    title: "Preguntas frecuentes",
    text: "Pagos, cuotas, transferencia, stock y todo lo demás.",
    href: "/faq",
  },
  {
    title: "Seguí tu pedido",
    text: "Consultá el estado con el número que te enviamos.",
    href: "/seguimiento",
  },
  {
    title: "Contacto",
    text: "WhatsApp, email y formulario. Te responde una persona.",
    href: "/contacto",
  },
];

export default function HelpPage() {
  return (
    <div className="container-x py-10 md:py-14">
      <header className="max-w-2xl">
        <p className="eyebrow text-stone">Ayuda</p>
        <h1 className="display-xl mt-3">Estamos para eso.</h1>
        <p className="mt-4 text-sm leading-relaxed text-stone">
          Comprar online tiene que ser fácil. Acá están las respuestas a las dudas más comunes y, si no encontrás la tuya, escribinos.
        </p>
      </header>

      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic, index) => (
          <Link key={topic.href} href={topic.href} className="group border border-line p-6 transition hover:border-ink hover:bg-paper-deep/30">
            <p className="font-display text-2xl text-line">0{index + 1}</p>
            <h2 className="mt-3 font-display text-xl leading-none tracking-tight">{topic.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-stone">{topic.text}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em]">
              Ver más <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-start justify-between gap-5 bg-ink p-7 text-paper md:flex-row md:items-center md:p-10">
        <div>
          <p className="eyebrow text-paper/75">Atención real</p>
          <h2 className="display-sm mt-2">¿No encontrás lo que buscás?</h2>
          <p className="mt-2 max-w-lg text-sm text-paper/75">
            Escribinos por WhatsApp. Respondemos de lunes a sábado de 10 a 20, y siempre una persona.
          </p>
        </div>
        <a href={whatsappLink("Hola TRAZA, necesito ayuda.")} target="_blank" rel="noreferrer" className="btn btn-dark shrink-0">
          <WhatsappIcon className="h-4 w-4" /> Escribir por WhatsApp
        </a>
      </div>

      <nav aria-label="Todos los enlaces de ayuda" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-xs text-stone">
        {helpLinks.map((link) => (
          <Link key={link.href} href={link.href} className="underline underline-offset-4 hover:text-ink">
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
