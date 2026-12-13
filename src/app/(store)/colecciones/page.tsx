import type { Metadata } from "next";
import { siteUrl } from "@/lib/config";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/site/reveal";
import { collections } from "@/lib/data/categories";
import { ArrowUpRightIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Colecciones",
  description: "Cápsulas, básicos y denim. Todas las colecciones de TRAZA en un solo lugar.",
  alternates: { canonical: siteUrl("/colecciones") },
};

export default function CollectionsPage() {
  return (
    <div className="container-x py-10 md:py-14">
      <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow text-stone">Colecciones</p>
          <h1 className="display-xl mt-3">Cápsulas, no temporadas.</h1>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            Trabajamos en series chicas. Cuando se agota, se agota. Estas son las que están en la calle hoy.
          </p>
        </div>
        <div className="relative hidden aspect-[3/4] w-44 shrink-0 overflow-hidden rounded-[18px] bg-paper-deep md:block lg:w-56">
          <Image
            src="/images/models/pexels-11844304.jpg"
            alt="Dos modelos con looks urbanos de TRAZA en estudio"
            fill
            sizes="224px"
            className="object-cover"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-night/40 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-ink backdrop-blur-md">
            Editorial 06
          </span>
        </div>
      </header>

      <div className="mt-10 grid gap-x-4 gap-y-10 md:mt-14 md:grid-cols-2">
        {collections.map((collection, index) => (
          <Reveal key={collection.slug} delay={index * 50}>
            <Link href={`/coleccion/${collection.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-paper-deep md:aspect-[5/4]">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 bg-paper px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-ink">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-ink/70">{collection.tagline}</p>
                    <p className="mt-1 font-display text-3xl leading-none tracking-[-0.01em]">{collection.name}</p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center border border-ink/50 transition group-hover:bg-paper group-hover:text-ink">
                    <ArrowUpRightIcon className="h-5 w-5" />
                  </span>
                </div>
              </div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-stone">{collection.description}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
