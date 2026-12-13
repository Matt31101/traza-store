"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { products } from "@/lib/data/products";
import { formatPrice } from "@/lib/format";
import { categories } from "@/lib/data/categories";
import { CloseIcon, SearchIcon } from "@/components/ui/icons";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return products
      .filter((product) => product.published)
      .filter((product) => {
        const haystack = `${product.name} ${product.category} ${product.colors.map((color) => color.name).join(" ")} ${product.fit}`.toLowerCase();
        return haystack.includes(term);
      })
      .slice(0, 6);
  }, [query]);

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label="Buscar productos" className="fixed inset-0 z-[90] flex flex-col bg-paper animate-fade-in">
      <div className="border-b border-line">
        <div className="container-x flex items-center gap-4 py-4 md:py-6">
          <SearchIcon className="h-5 w-5 shrink-0 text-stone" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscá remeras, denim, camperas…"
            className="w-full bg-transparent font-display text-2xl tracking-tight placeholder:font-sans placeholder:text-sm placeholder:normal-case placeholder:tracking-normal md:text-3xl"
            aria-label="Término de búsqueda"
          />
          <button type="button" onClick={onClose} aria-label="Cerrar búsqueda" className="shrink-0 p-2 hover:text-rust">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

      <div className="container-x flex-1 overflow-y-auto py-8 md:py-12">
        {query.trim() === "" ? (
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="eyebrow text-stone">Búsquedas frecuentes</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Remera oversize", "Jean baggy", "Campera moto", "Buzo frisa", "Zapatillas"].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="border border-line px-3 py-2 text-xs uppercase tracking-[0.1em] transition hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow text-stone">Categorías</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-6">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/categoria/${category.slug}`}
                      onClick={onClose}
                      className="flex items-center justify-between border-b border-line py-3 text-sm uppercase tracking-[0.06em] transition hover:text-rust"
                    >
                      {category.name}
                      <span className="text-stone">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : results.length === 0 ? (
          <div className="mx-auto max-w-lg py-10 text-center">
            <p className="display-sm">No encontramos “{query}”</p>
            <p className="mt-3 text-sm text-stone">
              Probá con “remera”, “jean” o “campera”. También podés escribirnos por WhatsApp y lo buscamos nosotros.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-baseline justify-between">
              <p className="eyebrow text-stone">{results.length} resultados</p>
              <Link href={`/buscar?q=${encodeURIComponent(query)}`} onClick={onClose} className="text-xs uppercase tracking-[0.12em] underline underline-offset-4">
                Ver todos
              </Link>
            </div>
            <ul className="mt-6 grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((product) => (
                <li key={product.id}>
                  <Link href={`/producto/${product.slug}`} onClick={onClose} className="group flex gap-4">
                    <div className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden bg-paper-deep">
                      <Image src={product.images[0].src} alt={product.images[0].alt} fill sizes="80px" className="object-cover transition duration-500 group-hover:scale-105" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="eyebrow text-stone">{categories.find((category) => category.slug === product.category)?.name}</p>
                      <p className="mt-1 font-display text-lg leading-none tracking-tight">{product.name}</p>
                      <p className="mt-2 text-sm">{formatPrice(product.price)}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
