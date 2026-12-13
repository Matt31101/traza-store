import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/site/reveal";
import { DemoNote } from "@/components/site/demo-note";
import { Marquee } from "@/components/site/marquee";
import { ProductCard } from "@/components/product/product-card";
import BlurText from "@/components/react-bits/BlurText/BlurText";
import ShinyText from "@/components/react-bits/ShinyText/ShinyText";
import SpotlightCard from "@/components/react-bits/SpotlightCard/SpotlightCard";
import Magnet from "@/components/react-bits/Magnet/Magnet";
import StarBorder from "@/components/react-bits/StarBorder/StarBorder";
import CountUp from "@/components/react-bits/CountUp/CountUp";
import GlareHover from "@/components/react-bits/GlareHover/GlareHover";
import { AuroraBackdrop, CampaignExpand, DotGridBackdrop } from "@/components/site/fx";
import { categories } from "@/lib/data/categories";
import { getBestSellers, getNewProducts } from "@/lib/data/products";
import { reviews, reviewSummary } from "@/lib/data/reviews";
import { commerce, stores, site, whatsappLink, siteUrl } from "@/lib/config";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CardIcon,
  PinIcon,
  ReturnIcon,
  StarIcon,
  TruckIcon,
} from "@/components/ui/icons";

export const metadata: Metadata = {
  title: { absolute: "TRAZA — Indumentaria urbana | Mar del Plata" },
  description: site.description,
  alternates: { canonical: siteUrl("/") },
};

const newest = getNewProducts(6);
const best = getBestSellers(4);
const featuredCategories = categories.filter((category) => category.slug !== "adolescentes");

const editorialModels = [
  {
    src: "/images/models/pexels-5493535.jpg",
    alt: "Modelo con remera oversize, bermuda y zapatillas en una plaza de Mar del Plata",
    index: "01",
    name: "Bruma",
    role: "Remera over + denim",
  },
  {
    src: "/images/models/pexels-39915457.jpg",
    alt: "Modelo sentado con buzo de frisa y pantalón cargo en un estudio minimalista",
    index: "02",
    name: "Distrito",
    role: "Frisa + cargo",
  },
  {
    src: "/images/models/pexels-41122846.jpg",
    alt: "Modelo con campera liviana y jean recto caminando por la ciudad",
    index: "03",
    name: "Óxido",
    role: "Campera + jean recto",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero editorial */}
      <section className="container-x pt-4 md:pt-6">
        <div className="relative isolate min-h-[600px] overflow-hidden rounded-[26px] border border-line bg-paper-deep md:min-h-[680px]">
          <Image
            src="/images/models/pexels-35374302.jpg"
            alt="Editorial de indumentaria urbana TRAZA en una calle de Mar del Plata"
            fill
            priority
            sizes="100vw"
            className="photo-grade animate-hero-drift object-cover object-[58%_center]"
          />
          <AuroraBackdrop className="opacity-60 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/45 to-night/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-night/70 via-transparent to-transparent" />

          <div className="relative flex min-h-[600px] flex-col justify-between p-6 md:min-h-[680px] md:p-10 lg:p-12">
            <div className="flex items-start justify-between gap-4">
              <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-ink/20 bg-night/25 px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-ink/85 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-rust" />
                <ShinyText
                  text={`Nueva temporada · ${site.city}`}
                  color="#F1EEE7"
                  shineColor="#C9A86A"
                  speed={5}
                  shineWidth={28}
                  trigger="view"
                />
              </p>
              <p className="hidden text-[9px] uppercase tracking-[0.34em] text-ink/60 [writing-mode:vertical-rl] md:block">
                Hecho en Mar del Plata
              </p>
            </div>

            <div className="max-w-3xl">
              <BlurText
                as="h1"
                text="Calce propio"
                className="display-hero max-w-[6.4ch] text-ink after:content-['.'] after:text-rust"
                animateBy="words"
                direction="bottom"
                delay={150}
                stepDuration={0.5}
                trigger="load"
              />
              <p className="animate-rise mt-6 max-w-md text-sm leading-relaxed text-ink/70 [animation-delay:160ms] md:text-base">
                Denim, frisa y básicos con la caída justa. Diseñado para la calle, no para la vidriera.
              </p>
              <div className="animate-rise mt-8 flex flex-wrap items-center gap-3 [animation-delay:240ms]">
                <StarBorder
                  as={Link}
                  href="/tienda"
                  color="#C9A86A"
                  trailColor="#E4CFA1"
                  backgroundColor="#A9C7B4"
                  textColor="#0B110D"
                  borderColor="rgba(241,238,231,0.3)"
                  radius={999}
                  thickness={1}
                  duration={6}
                  trailLength={0.28}
                  glow={0.5}
                  className="px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] hover:brightness-105"
                >
                  Ver la tienda
                </StarBorder>
                <Link
                  href="/coleccion/nuevo-ingreso"
                  className="btn border-ink/35 bg-ink/10 text-ink backdrop-blur-md hover:border-ink hover:bg-ink hover:text-paper"
                >
                  Nuevo ingreso
                </Link>
              </div>
            </div>

            <div className="mt-10 flex items-end justify-between gap-4 border-t border-ink/20 pt-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-ink/60">Cápsula 06</p>
                <BlurText
                  text="Calle sin filtro"
                  className="mt-1 font-display text-2xl leading-none text-ink md:text-3xl"
                  animateBy="words"
                  direction="top"
                  delay={90}
                  stepDuration={0.45}
                  trigger="view"
                />
              </div>
              <span className="scroll-cue hidden pb-1 md:inline-flex" aria-hidden="true">
                Deslizá
                <span className="scroll-cue__line" />
              </span>
              <Magnet padding={90} magnetStrength={3.5} wrapperClassName="shrink-0">
                <Link
                  href="/coleccion/nuevo-ingreso"
                  className="grid h-12 w-12 place-items-center rounded-full border border-ink/40 text-ink backdrop-blur-sm transition hover:bg-ink hover:text-paper"
                  aria-label="Ver la cápsula"
                >
                  <ArrowUpRightIcon className="h-5 w-5" />
                </Link>
              </Magnet>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-3 divide-x divide-line border-x border-b border-line">
          {[
            { label: "Prendas en tienda", to: 16 },
            { label: "Locales", to: stores.length },
            { label: "Días para cambiar", to: commerce.returnDays },
          ].map((item) => (
            <div key={item.label} className="px-4 py-6 md:px-8 md:py-8">
              <dt className="text-[9px] uppercase tracking-[0.18em] text-stone md:text-[10px]">{item.label}</dt>
              <dd className="mt-2 font-display text-3xl leading-none md:text-4xl">
                <CountUp to={item.to} duration={1.8} easing="expo" />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Marquee
        className="mt-10"
        items={[
          "Envío gratis desde $200.000",
          "20% OFF con transferencia",
          "3 y 6 cuotas sin interés",
          "Retiro gratis en 4 locales",
        ]}
      />

      <section className="container-x py-16 md:py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-stone">
              <span className="text-brass">01</span> — Categorías
            </p>
            <h2 className="display-xl mt-4">Elegí por silueta.</h2>
          </div>
          <Link href="/tienda" className="link-underline flex items-center gap-2 pb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/80">
            Ver todo <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-3 md:gap-5">
          {featuredCategories.map((category, index) => (
            <Reveal
              key={category.slug}
              delay={index * 60}
              className={index % 3 === 1 ? "md:mt-12" : undefined}
            >
              <GlareHover
                width="100%"
                borderRadius="22px"
                glareColor="#c9a86a"
                glareOpacity={0.3}
                glareAngle={-38}
                glareSize={34}
                variant="streak"
                rimGlint={false}
                mode="hover"
                intro
                style={{ display: "block" }}
              >
                <SpotlightCard
                  className="w-full rounded-[22px]"
                  style={{ padding: 0 }}
                  spotlightColor="rgba(169, 199, 180, 0.38)"
                  spotlightSize={340}
                  softness={0.7}
                >
                  <Link href={`/categoria/${category.slug}`} className="group relative block overflow-hidden rounded-[22px] bg-paper-deep">
                    <div className="relative aspect-[4/5]">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        sizes="(min-width: 768px) 33vw, 50vw"
                        className="photo-grade object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent" />
                      <span className="absolute left-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-ink/30 bg-night/25 text-[10px] tracking-[0.1em] text-ink/85 backdrop-blur-md transition duration-500 group-hover:border-brass/60 group-hover:text-brass">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-ink md:p-5">
                        <div>
                          <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-ink/60">{category.sizesLabel}</p>
                          <p className="mt-1 font-display text-xl leading-none md:text-2xl">{category.name}</p>
                        </div>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/40 transition duration-300 group-hover:bg-ink group-hover:text-paper">
                          <ArrowUpRightIcon className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </SpotlightCard>
              </GlareHover>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/50 py-16 md:py-24">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-stone">
                <span className="text-brass">02</span> — Recién llegado
              </p>
              <h2 className="display-xl mt-4">Nuevo esta semana.</h2>
            </div>
            <Link href="/coleccion/nuevo-ingreso" className="link-underline flex items-center gap-2 pb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/80">
              Ver colección <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 no-scrollbar md:hidden">
            {newest.map((product) => (
              <div key={product.id} className="w-[74%] shrink-0 snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="mt-10 hidden grid-cols-2 gap-x-5 gap-y-12 md:grid lg:grid-cols-3">
            {newest.slice(0, 6).map((product, index) => (
              <Reveal key={product.id} delay={index * 40}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial de modelos */}
      <section className="container-x py-16 md:py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-stone">
              <span className="text-brass">03</span> — Editorial
            </p>
            <h2 className="display-xl mt-4">La calle tiene modelos.</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
              Tres formas de llevar la misma idea: ropa que se mueve con el cuerpo, sin pose ni guion.
            </p>
          </div>
          <Link href="/colecciones" className="link-underline flex items-center gap-2 pb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/80">
            Ver campañas <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
          {editorialModels.map((model, index) => (
            <Reveal key={model.index} delay={index * 80}>
              <figure className="group relative overflow-hidden rounded-[22px] bg-paper-deep">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={model.src}
                    alt={model.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="photo-grade object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-night/10" />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-ink">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.2em] text-ink/60">{model.role}</p>
                      <p className="mt-1 font-display text-2xl leading-none">{model.name}</p>
                    </div>
                    <span className="text-[10px] tracking-[0.18em] text-ink/55">{model.index}</span>
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-[11px] text-stone/80">
          Fotografía editorial de demostración. Las prendas de las imágenes son referencias de styling.
        </p>
      </section>

      <section className="container-x pb-16 md:pb-24">
        <div className="grid overflow-hidden rounded-[26px] border border-line md:grid-cols-2">
          <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[580px]">
            <Image
              src="/images/models/pexels-15968866.jpg"
              alt="Modelo con campera de cuero y anteojos en la calle"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="photo-grade object-cover object-[50%_30%]"
            />
            <div className="absolute left-5 top-5 rounded-full bg-night/35 px-3 py-2 text-[9px] uppercase tracking-[0.16em] text-ink/85 backdrop-blur-md">
              Lookbook 06
            </div>
          </div>
          <div className="relative isolate flex flex-col overflow-hidden bg-ink p-8 text-paper md:p-12 lg:p-16">
            <AuroraBackdrop variant="brass" className="opacity-55" />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <p className="eyebrow text-paper/75">
                <ShinyText text="La forma TRAZA" color="#F1EEE7" shineColor="#C9A86A" speed={6} shineWidth={34} trigger="view" />
              </p>
              <div className="my-10 md:my-14">
                <h2 className="display-xl">
                  No hacemos
                  <br />
                  básicos.
                  <br />
                  Hacemos
                  <br />
                  <span className="italic text-moss">uniformes.</span>
                </h2>
                <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/75">
                  Prendas pensadas para usarse todos los días, lavarse mil veces y seguir teniendo la misma caída. Sin temporadas de usar y tirar.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/nosotros" className="btn btn-secondary border-paper/30 text-paper hover:bg-paper hover:text-ink">
                  Conocé TRAZA
                </Link>
                <a
                  href={whatsappLink("Hola TRAZA, quiero asesoramiento de talle.")}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-medium uppercase tracking-[0.14em] text-paper/75 underline underline-offset-4 transition hover:text-paper"
                >
                  Te asesoramos por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x pb-16 md:pb-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-stone">
              <span className="text-brass">04</span> — Los que no fallan
            </p>
            <h2 className="display-xl mt-4">Best sellers.</h2>
          </div>
          <Link href="/tienda?orden=mas-vendidos" className="link-underline flex items-center gap-2 pb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/80">
            Ver todos <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 md:mt-12 lg:grid-cols-4">
          {best.map((product, index) => (
            <Reveal key={product.id} delay={index * 50}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <CampaignExpand
        src="/images/models/pexels-17065356.jpg"
        alt="Modelo joven con anteojos de sol y campera liviana junto a un auto clásico"
        eyebrow="Línea adolescentes · 10 al 18"
        title="Del 12 al 17."
        copy="Misma actitud, otra medida. Remeras y buzos pensados para pibes de 12 a 17, con calces que acompañan el cuerpo y no lo aprietan."
      >
        <Link href="/categoria/adolescentes" className="btn btn-primary mt-6 w-full sm:w-auto">
          Ver línea adolescentes
        </Link>
      </CampaignExpand>

      <section className="container-x pb-16 md:pb-24">
        <div className="grid grid-cols-2 overflow-hidden rounded-[22px] border border-line bg-paper-deep/40 md:grid-cols-4">
          {[
            { icon: TruckIcon, title: "Envío gratis", text: "En compras desde $200.000" },
            { icon: CardIcon, title: "20% OFF", text: "Pagando por transferencia" },
            { icon: ReturnIcon, title: "Cambios sin cargo", text: "Primer cambio gratis · 30 días" },
            { icon: PinIcon, title: "Retiro en local", text: "4 locales en Mar del Plata" },
          ].map(({ icon: Icon, title, text }, index) => (
            <div
              key={title}
              className={`flex flex-col gap-3 px-5 py-8 md:px-7 md:py-10 ${index > 1 ? "border-t border-line md:border-t-0" : ""} ${index > 0 ? "border-l border-line" : ""}`}
            >
              <Icon className="h-5 w-5 text-rust" />
              <div>
                <p className="font-display text-base leading-tight">{title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-stone">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pb-16 md:pb-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-stone">
              <span className="text-brass">05</span> — Lo que dicen
            </p>
            <h2 className="display-xl mt-4">
              {reviewSummary.rating.toFixed(1)} de promedio<span className="text-rust">.</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 pb-1 text-sm text-stone">
            <span className="flex gap-0.5 text-brass" role="img" aria-label={`Promedio ${reviewSummary.rating.toFixed(1)} de 5 estrellas`}>
              {Array.from({ length: 5 }).map((_, index) => (
                <StarIcon key={index} className="h-4 w-4" />
              ))}
            </span>
            <span>{reviewSummary.count} reseñas</span>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
          {reviews.slice(0, 3).map((review, index) => (
            <Reveal key={review.id} delay={index * 70} className="flex flex-col justify-between rounded-[20px] border border-line bg-paper-deep/50 p-6 md:p-7">
              <div>
                <div className="flex gap-0.5 text-brass" role="img" aria-label={`${review.rating} de 5 estrellas`}>
                  {Array.from({ length: review.rating }).map((_, starIndex) => (
                    <StarIcon key={starIndex} className="h-3.5 w-3.5" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-ink/85">“{review.text}”</blockquote>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <p className="text-xs font-medium uppercase tracking-[0.1em]">{review.author}</p>
                <p className="text-[11px] text-stone">{review.city}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <DemoNote className="mt-4">
          Vista de demostración: el promedio, la cantidad y las opiniones son datos de ejemplo.
        </DemoNote>
      </section>

      <section className="relative overflow-hidden border-y border-line bg-paper-deep/40 py-16 md:py-24">
        <DotGridBackdrop />
        <div className="container-x relative">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-stone">
                <span className="text-brass">06</span> — Locales
              </p>
              <h2 className="display-xl mt-4">
                Cuatro locales.
                <br />
                Una misma calle.
              </h2>
            </div>
            <Link href="/locales" className="link-underline flex items-center gap-2 pb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/80">
              Ver todos <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-4">
            {stores.map((store, index) => (
              <Reveal key={store.id} delay={index * 50}>
                <div className="flex h-full flex-col justify-between rounded-[20px] border border-line bg-paper/60 p-5 transition duration-300 hover:border-rust/40">
                  <div>
                    <p className="font-display text-4xl leading-none text-line">0{index + 1}</p>
                    <p className="mt-5 font-display text-xl leading-none">{store.name}</p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-rust">{store.line}</p>
                    <p className="mt-4 text-xs leading-relaxed text-stone">
                      {store.city}
                      <br />
                      {store.hours}
                    </p>
                  </div>
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 flex items-center justify-between border-t border-line pt-3 text-[10px] font-medium uppercase tracking-[0.1em] transition hover:text-rust"
                  >
                    Cómo llegar <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-24">
        <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-[26px] border border-line bg-paper-deep/60 p-8 md:grid-cols-2 md:p-12 lg:p-16">
          <AuroraBackdrop variant="brass" className="opacity-45" />
          <div className="relative z-10">
            <p className="eyebrow text-stone">Atención real</p>
            <h2 className="display-lg mt-3">¿Dudás con el talle?</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
              Escribinos con tu altura y contextura. Te responde una persona, no un bot. También podés pasar por cualquiera de los cuatro locales y probarte todo.
            </p>
          </div>
          <div className="relative z-10 flex flex-col gap-3 md:items-end">
            <a href={whatsappLink("Hola TRAZA, necesito ayuda para elegir un talle.")} target="_blank" rel="noreferrer" className="btn btn-primary w-full md:w-auto">
              Hablar por WhatsApp
            </a>
            <Link href="/guia-de-talles" className="btn btn-secondary w-full md:w-auto">
              Ver guía de talles
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
