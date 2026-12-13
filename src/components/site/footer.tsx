import Link from "next/link";
import { categories } from "@/lib/data/categories";
import { helpLinks, site, stores, whatsappLink } from "@/lib/config";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { ArrowUpRightIcon, InstagramIcon, WhatsappIcon } from "@/components/ui/icons";

export function Footer() {
  return (
    <footer className="mt-20 bg-paper-deep text-ink">
      <div className="container-x border-b border-ink/15 py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-end">
          <div>
            <p className="eyebrow text-ink/60">Comunidad TRAZA</p>
            <h2 className="display-xl mt-3">
              Entrá
              <br />
              primero.
            </h2>
          </div>
          <div className="md:justify-self-end md:w-full md:max-w-md">
            <p className="mb-5 text-sm text-ink/60">
              Nuevos ingresos, reposiciones y códigos solo para la lista.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="container-x grid gap-10 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-4">
          <p className="font-sans text-2xl font-bold uppercase leading-none tracking-[0.06em]">
            Traza<span className="text-stone">.</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink/60">
            Indumentaria urbana hecha en {site.city}. No seguimos la calle: la vestimos.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a href={site.instagram} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center border border-ink/25 transition hover:border-ink hover:bg-ink hover:text-paper" aria-label="Instagram">
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center border border-ink/25 transition hover:border-ink hover:bg-ink hover:text-paper" aria-label="WhatsApp">
              <WhatsappIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="md:col-span-2">
          <p className="eyebrow text-ink/60">Tienda</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.slice(0, 6).map((category) => (
              <li key={category.slug}>
                <Link href={`/categoria/${category.slug}`} className="text-ink/75 transition hover:text-rust">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="eyebrow text-ink/60">Ayuda</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {helpLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ink/75 transition hover:text-rust">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow text-ink/60">Locales</p>
          <ul className="mt-4 space-y-4">
            {stores.map((store) => (
              <li key={store.id} className="flex items-start justify-between gap-4 border-b border-ink/10 pb-3">
                <div>
                  <p className="text-sm">{store.name}</p>
                  <p className="text-xs text-ink/60">{store.line} · {store.hours}</p>
                </div>
                <a href={store.mapsUrl} target="_blank" rel="noreferrer" aria-label={`Cómo llegar a ${store.name}`} className="-mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center text-ink/50 transition hover:text-rust">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${site.email}`} className="mt-5 inline-block text-sm text-ink/75 underline underline-offset-4 transition hover:text-rust">
            {site.email}
          </a>
        </div>
      </div>

      <div className="container-x flex flex-col gap-5 border-t border-ink/15 py-6 text-[11px] text-ink/60 md:flex-row md:items-center md:justify-between">
        <p>© 2026 {site.legalName} · CUIT {site.cuit}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li><Link href="/legales" className="hover:text-rust">Términos y condiciones</Link></li>
          <li><Link href="/legales#privacidad" className="hover:text-rust">Privacidad</Link></li>
          <li>
            <a href="https://www.argentina.gob.ar/produccion/defensadelconsumidor" target="_blank" rel="noreferrer" className="hover:text-rust">
              Defensa del Consumidor
            </a>
          </li>
          <li><Link href="/legales#arrepentimiento" className="hover:text-rust">Botón de arrepentimiento</Link></li>
        </ul>
      </div>

      <div className="border-t border-ink/10">
        <div className="container-x flex flex-wrap items-center gap-2 py-5">
          <span className="mr-2 text-[10px] uppercase tracking-[0.14em] text-ink/60">Medios de pago</span>
          {["Mercado Pago", "Visa", "Mastercard", "Transferencia", "GOcuotas"].map((method) => (
            <span key={method} className="border border-ink/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.06em] text-ink/70">
              {method}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
