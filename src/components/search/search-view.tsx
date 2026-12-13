"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Catalog, type CatalogFilters } from "@/components/catalog/catalog";
import { SearchIcon } from "@/components/ui/icons";
import { products } from "@/lib/data/products";
import { withBasePath } from "@/lib/config";

function first(params: URLSearchParams, key: string): string | undefined {
  return params.get(key) ?? undefined;
}

export function SearchView() {
  const params = useSearchParams();
  const q = (params.get("q") ?? "").trim();
  const initial: CatalogFilters = {
    cat: first(params, "cat"),
    talle: first(params, "talle"),
    color: first(params, "color"),
    calce: first(params, "calce"),
    precio: first(params, "precio"),
    disp: first(params, "disp"),
    orden: first(params, "orden"),
  };

  if (!q) {
    return (
      <div className="container-x py-16 md:py-24">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow text-stone">Buscar</p>
          <h1 className="display-xl mt-3">¿Qué estás buscando?</h1>
          <p className="mt-4 text-sm text-stone">
            Escribí una prenda, un calce o un color. También podés entrar por categoría.
          </p>
          <form action={withBasePath("/buscar")} method="get" className="mx-auto mt-8 flex max-w-md border border-ink">
            <label htmlFor="search-page-q" className="sr-only">Buscar productos</label>
            <input id="search-page-q" name="q" placeholder="Ej: jean baggy" className="h-12 w-full bg-transparent px-4 text-sm focus:outline-none" />
            <button type="submit" className="grid w-12 place-items-center bg-ink text-paper transition hover:bg-rust" aria-label="Buscar">
              <SearchIcon className="h-5 w-5" />
            </button>
          </form>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {["remera", "jean", "campera", "buzo", "zapatilla"].map((term) => (
              <Link key={term} href={`/buscar?q=${term}`} className="border border-line px-3 py-2 text-[11px] uppercase tracking-[0.08em] transition hover:border-ink">
                {term}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const term = q.toLowerCase();
  const results = products.filter((product) => {
    const haystack = [
      product.name,
      product.description,
      product.category,
      product.fit,
      ...product.colors.map((color) => color.name),
      ...product.collections,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(term);
  });

  return (
    <Catalog
      products={results}
      initial={initial}
      eyebrow={`Búsqueda · ${results.length} ${results.length === 1 ? "resultado" : "resultados"}`}
      title={`“${q}”`}
      description={results.length === 0 ? "No encontramos coincidencias. Probá con otra palabra o mirá toda la tienda." : "Esto es lo que encontramos para tu búsqueda."}
      showCategoryFilter={false}
      headerExtra={
        <form action={withBasePath("/buscar")} method="get" className="flex max-w-sm border border-line">
          <label htmlFor="search-refine" className="sr-only">Refinar búsqueda</label>
          <input id="search-refine" name="q" defaultValue={q} className="h-11 w-full bg-transparent px-3 text-sm focus:outline-none" />
          <button type="submit" className="grid w-11 place-items-center border-l border-line transition hover:bg-ink hover:text-paper" aria-label="Buscar de nuevo">
            <SearchIcon className="h-4 w-4" />
          </button>
        </form>
      }
    />
  );
}
