"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { products, totalStock } from "@/lib/data/products";
import { categories } from "@/lib/data/categories";
import { formatPrice, transferPrice } from "@/lib/format";
import { ArrowUpRightIcon, SearchIcon } from "@/components/ui/icons";

export function AdminProducts() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("todas");
  const [stockFilter, setStockFilter] = useState("todos");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return products.filter((product) => {
      if (category !== "todas" && product.category !== category) return false;
      const stock = totalStock(product);
      if (stockFilter === "bajo" && stock > 12) return false;
      if (stockFilter === "agotado" && stock > 0) return false;
      if (!term) return true;
      return `${product.name} ${product.id} ${product.category}`.toLowerCase().includes(term);
    });
  }, [query, category, stockFilter]);

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-stone">Catálogo</p>
          <h1 className="display-sm mt-1">Productos</h1>
        </div>
        <p className="text-[11px] text-stone">{filtered.length} de {products.length} productos</p>
      </header>

      <div className="mt-5 flex flex-wrap items-end gap-3">
        <label className="relative flex-1 sm:max-w-xs">
          <span className="sr-only">Buscar producto</span>
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por nombre o SKU"
            className="h-10 w-full border border-line bg-transparent pl-9 pr-3 text-xs focus:border-ink focus:outline-none"
          />
        </label>
        <label className="text-[10px] uppercase tracking-[0.08em] text-stone">
          <span className="mb-1 block">Categoría</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-10 border border-line bg-transparent px-2 text-xs text-ink focus:border-ink focus:outline-none">
            <option value="todas">Todas</option>
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>{item.name}</option>
            ))}
          </select>
        </label>
        <label className="text-[10px] uppercase tracking-[0.08em] text-stone">
          <span className="mb-1 block">Stock</span>
          <select value={stockFilter} onChange={(event) => setStockFilter(event.target.value)} className="h-10 border border-line bg-transparent px-2 text-xs text-ink focus:border-ink focus:outline-none">
            <option value="todos">Todos</option>
            <option value="bajo">Stock bajo</option>
            <option value="agotado">Agotados</option>
          </select>
        </label>
      </div>

      <div className="mt-4 overflow-x-auto border border-line">
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead className="bg-paper-deep/40">
            <tr className="border-b border-line text-[9px] uppercase tracking-[0.1em] text-stone">
              <th className="px-3 py-2.5 font-semibold">Producto</th>
              <th className="px-3 py-2.5 font-semibold">Categoría</th>
              <th className="px-3 py-2.5 font-semibold">Precio</th>
              <th className="px-3 py-2.5 font-semibold">c/ transf.</th>
              <th className="px-3 py-2.5 font-semibold">Stock</th>
              <th className="px-3 py-2.5 font-semibold">Estado</th>
              <th className="px-3 py-2.5 text-right font-semibold">Ficha</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product) => {
              const stock = totalStock(product);
              const categoryName = categories.find((item) => item.slug === product.category)?.name ?? product.category;
              return (
                <tr key={product.id} className="border-b border-line/70 transition hover:bg-paper-deep/20">
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-3">
                      <div className="relative aspect-[4/5] w-9 shrink-0 overflow-hidden bg-paper-deep">
                        <Image src={product.images[0].src} alt="" fill sizes="36px" className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium">{product.name}</p>
                        <p className="text-[10px] text-stone">{product.id.toUpperCase()} · {product.sizes.length} talles</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-stone">{categoryName}</td>
                  <td className="px-3 py-2.5">{formatPrice(product.price)}</td>
                  <td className="px-3 py-2.5 text-rust">{formatPrice(transferPrice(product.price))}</td>
                  <td className="px-3 py-2.5">
                    <span className={stock === 0 ? "font-semibold text-rust" : stock <= 12 ? "font-semibold text-ink" : "text-stone"}>
                      {stock === 0 ? "Agotado" : `${stock} u.`}
                    </span>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="border border-line px-1.5 py-0.5 text-[9px] uppercase tracking-[0.06em]">
                      {product.published ? "Publicado" : "Borrador"}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <Link href={`/producto/${product.slug}`} aria-label={`Ver ${product.name}`} className="inline-flex p-1 text-stone transition hover:text-ink">
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <p className="mt-6 border border-line p-8 text-center text-xs text-stone">
          No hay productos con esos filtros.
        </p>
      )}

      <p className="mt-4 text-[10px] leading-relaxed text-stone">
        Para editar precios, stock o fotos, en producción se usa el panel conectado a Supabase (CRUD con RLS). Esta vista es de solo lectura para la demo.
      </p>
    </div>
  );
}
