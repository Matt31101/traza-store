import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink, siteUrl } from "@/lib/config";
import { ArrowRightIcon, WhatsappIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "TRAZA es indumentaria urbana de Mar del Plata. Prendas con calce propio, series chicas y atención real.",
  alternates: { canonical: siteUrl("/nosotros") },
};

export default function AboutPage() {
  return (
    <div>
      <section className="container-x pt-10 md:pt-14">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-stone">Nosotros</p>
            <h1 className="display-hero mt-4">
              La calle
              <br />
              no se
              <br />
              imita<span className="text-rust">.</span>
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pb-4">
            <p className="text-sm leading-relaxed text-stone md:text-base">
              TRAZA nace en {site.city} con una idea simple: hacer la ropa que queremos usar. Sin seguir tendencias de vidriera, sin temporadas que caducan en dos semanas.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              Trabajamos en series chicas, con talleres locales y telas que aguantan el uso real. Si algo no nos lo pondríamos, no lo vendemos.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x mt-8 md:mt-12">
        <div className="relative aspect-[16/10] overflow-hidden bg-paper-deep md:aspect-[21/9]">
          <Image
            src="/images/look-01.jpg"
            alt="Editorial TRAZA en Mar del Plata"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent" />
          <p className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.24em] text-ink/80 md:bottom-6 md:left-6">
            Editorial 06 · {site.city}
          </p>
        </div>
      </section>

      <section className="container-x py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Calce propio",
              text: "Cada prenda se prueba en cuerpos reales antes de producirse. Corregimos el molde hasta que cae como queremos.",
            },
            {
              title: "Series chicas",
              text: "Producimos poco y reponemos lo que funciona. Preferimos que se agote antes que llenar el depósito de stock que nadie usa.",
            },
            {
              title: "Atención real",
              text: "No hay bots ni respuestas automáticas. Escribís y te contesta alguien que conoce el producto y se lo probó.",
            },
          ].map((value, index) => (
            <div key={value.title} className="border-t border-ink pt-4">
              <p className="font-display text-3xl text-line">0{index + 1}</p>
              <h2 className="mt-2 font-display text-xl leading-none tracking-[-0.01em]">{value.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/40">
        <div className="container-x grid items-stretch md:grid-cols-2">
          <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[520px]">
            <Image src="/images/store-01.jpg" alt="Local TRAZA" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-between p-8 md:p-12 lg:p-16">
            <p className="eyebrow text-stone">El local</p>
            <div className="my-10">
              <h2 className="display-lg">Cuatro puertas, la misma gente.</h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
                Empezamos con un local sobre Güemes y hoy somos cuatro. Cada uno tiene su personalidad: la casa central, la línea adolescentes, el local de cambios y el de denim. Pero la atención es la misma en todos.
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
                Podés probarte, cambiar una prenda o retirar un pedido online. Sin costo y sin vueltas.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/locales" className="btn btn-primary">
                Ver locales <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a href={whatsappLink("Hola TRAZA, quiero conocer más sobre la marca.")} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <WhatsappIcon className="h-4 w-4" /> Escribinos
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <p className="eyebrow text-stone">Cómo trabajamos</p>
            <h2 className="display-xl mt-3">Menos colecciones.<br />Más uso.</h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-stone md:col-span-5 md:pt-2">
            <p>
              Diseñamos pocas prendas por temporada y las mejoramos con cada producción. Si un calce funciona, no lo cambiamos por cambiarlo.
            </p>
            <p>
              Elegimos telas por cómo envejecen, no por cómo se ven en la foto. El denim se gasta, la frisa se lava y la remera se estira. Tiene que seguir quedando bien.
            </p>
            <p>
              Producimos con talleres de Mar del Plata y Buenos Aires, con volúmenes chicos y sin stock muerto. Es más caro, pero es la única forma que conocemos de hacer esto bien.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x pb-8">
        <div className="flex flex-col items-start justify-between gap-5 border border-line p-7 md:flex-row md:items-center md:p-10">
          <div>
            <p className="eyebrow text-stone">Nuevo ingreso</p>
            <p className="display-sm mt-2">Lo que acaba de llegar.</p>
          </div>
          <Link href="/coleccion/nuevo-ingreso" className="btn btn-primary w-full md:w-auto">
            Ver la colección <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
