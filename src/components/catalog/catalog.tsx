"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/product/product-card";
import { categories } from "@/lib/data/categories";
import { allColors, productInStock, stockFor } from "@/lib/data/products";
import { cn, formatPrice } from "@/lib/format";
import { CloseIcon, FilterIcon } from "@/components/ui/icons";

export type CatalogFilters = {
  cat?: string;
  talle?: string;
  color?: string;
  calce?: string;
  precio?: string;
  disp?: string;
  orden?: string;
};

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL", "U", "10", "12", "14", "16", "18", "36", "38", "39", "40", "41", "42", "43", "44", "45", "46", "48", "50", "52"];
const PRICE_RANGES: Array<{ value: string; label: string; min: number; max: number }> = [
  { value: "0-50000", label: "Hasta $50.000", min: 0, max: 50_000 },
  { value: "50000-80000", label: "$50.000 a $80.000", min: 50_000, max: 80_000 },
  { value: "80000-100000", label: "$80.000 a $100.000", min: 80_000, max: 100_000 },
  { value: "100000-9999999", label: "Más de $100.000", min: 100_000, max: 9_999_999 },
];
const FIT_LABELS: Record<string, string> = {
  oversize: "Oversize",
  boxy: "Boxy",
  regular: "Regular",
  relajado: "Relajado",
  baggy: "Baggy",
  entallado: "Entallado",
};
const SORT_OPTIONS = [
  { value: "novedades", label: "Novedades" },
  { value: "precio-asc", label: "Precio: menor a mayor" },
  { value: "precio-desc", label: "Precio: mayor a menor" },
  { value: "mas-vendidos", label: "Más vendidos" },
];
const SIZE_KEY = "traza.size.v1";
const FILTER_KEYS: Array<keyof CatalogFilters> = ["cat", "talle", "color", "calce", "precio", "disp", "orden"];

export function Catalog({
  products,
  initial = {},
  eyebrow,
  title,
  description,
  showCategoryFilter = false,
  headerExtra,
}: {
  products: Product[];
  initial?: CatalogFilters;
  eyebrow: string;
  title: string;
  description?: string;
  showCategoryFilter?: boolean;
  headerExtra?: React.ReactNode;
}) {
  const [filters, setFilters] = useState<CatalogFilters>({
    cat: initial.cat ?? "",
    talle: initial.talle ?? "",
    color: initial.color ?? "",
    calce: initial.calce ?? "",
    precio: initial.precio ?? "",
    disp: initial.disp ?? "",
    orden: initial.orden ?? "novedades",
  });
  const [visible, setVisible] = useState(8);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mySize, setMySize] = useState("");
  const firstRender = useRef(true);

  // En el export estático no hay searchParams del servidor: los filtros se leen de la URL.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl: CatalogFilters = {};
    FILTER_KEYS.forEach((key) => {
      const value = params.get(key);
      if (value) fromUrl[key] = value;
    });
    if (Object.keys(fromUrl).length > 0) setFilters((current) => ({ ...current, ...fromUrl }));
  }, []);

  useEffect(() => {
    setMySize(window.localStorage.getItem(SIZE_KEY) ?? "");
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [drawerOpen]);

  // Mantiene la URL compartible, sin recargar la página.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const params = new URLSearchParams(window.location.search);
    (Object.keys(filters) as Array<keyof CatalogFilters>).forEach((key) => {
      const value = filters[key];
      if (value && !(key === "orden" && value === "novedades")) params.set(key, value);
      else params.delete(key);
    });
    const query = params.toString();
    window.history.replaceState(null, "", query ? `${window.location.pathname}?${query}` : window.location.pathname);
  }, [filters]);

  const sizes = useMemo(() => {
    const set = new Set(products.flatMap((product) => product.sizes));
    return [...set].sort((a, b) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(b));
  }, [products]);

  const colors = useMemo(() => {
    const map = new Map(allColors.map((color) => [color.slug, color]));
    return products
      .flatMap((product) => product.colors)
      .filter((color, index, array) => array.findIndex((item) => item.slug === color.slug) === index)
      .map((color) => map.get(color.slug) ?? color);
  }, [products]);

  const fits = useMemo(() => [...new Set(products.map((product) => product.fit))], [products]);

  const categoryOptions = useMemo(() => {
    const slugs = [...new Set(products.map((product) => product.category))];
    return categories.filter((category) => slugs.includes(category.slug));
  }, [products]);

  const filtered = useMemo(() => {
    const range = PRICE_RANGES.find((item) => item.value === filters.precio);
    const result = products.filter((product) => {
      if (filters.cat && product.category !== filters.cat) return false;
      if (filters.talle) {
        const hasSize = product.sizes.includes(filters.talle);
        const hasStock = product.colors.some((color) => stockFor(product, color.slug, filters.talle!) > 0);
        if (!hasSize || !hasStock) return false;
      }
      if (filters.color && !product.colors.some((color) => color.slug === filters.color)) return false;
      if (filters.calce && product.fit !== filters.calce) return false;
      if (range && (product.price < range.min || product.price > range.max)) return false;
      if (filters.disp === "stock" && !productInStock(product)) return false;
      return true;
    });

    switch (filters.orden) {
      case "precio-asc":
        return result.sort((a, b) => a.price - b.price);
      case "precio-desc":
        return result.sort((a, b) => b.price - a.price);
      case "mas-vendidos":
        return result.sort((a, b) => Number(Boolean(b.bestSeller)) - Number(Boolean(a.bestSeller)) || b.reviewCount - a.reviewCount);
      default:
        return result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
  }, [products, filters]);

  useEffect(() => {
    setVisible(8);
  }, [filters]);

  const activeCount = [filters.cat, filters.talle, filters.color, filters.calce, filters.precio, filters.disp].filter(Boolean).length;
  const hasFilters = activeCount > 0;

  const setFilter = (key: keyof CatalogFilters, value: string) => {
    setFilters((current) => ({ ...current, [key]: current[key] === value ? "" : value }));
  };

  const clearAll = () => {
    setFilters({ cat: "", talle: "", color: "", calce: "", precio: "", disp: "", orden: filters.orden });
  };

  const rememberSize = (size: string) => {
    setMySize(size);
    window.localStorage.setItem(SIZE_KEY, size);
    setFilters((current) => ({ ...current, talle: current.talle === size ? "" : size }));
  };

  const chips: Array<{ key: keyof CatalogFilters; label: string }> = [];
  if (filters.cat) chips.push({ key: "cat", label: categoryOptions.find((item) => item.slug === filters.cat)?.name ?? filters.cat });
  if (filters.talle) chips.push({ key: "talle", label: `Talle ${filters.talle}` });
  if (filters.color) chips.push({ key: "color", label: colors.find((item) => item.slug === filters.color)?.name ?? filters.color });
  if (filters.calce) chips.push({ key: "calce", label: FIT_LABELS[filters.calce] ?? filters.calce });
  if (filters.precio) chips.push({ key: "precio", label: PRICE_RANGES.find((item) => item.value === filters.precio)?.label ?? filters.precio });
  if (filters.disp) chips.push({ key: "disp", label: "Solo con stock" });

  const filterContent = (
    <div className="space-y-7">
      {showCategoryFilter && categoryOptions.length > 1 && (
        <FilterGroup legend="Categoría">
          <div className="space-y-1.5">
            {categoryOptions.map((category) => (
              <FilterButton key={category.slug} active={filters.cat === category.slug} onClick={() => setFilter("cat", category.slug)}>
                {category.name}
              </FilterButton>
            ))}
          </div>
        </FilterGroup>
      )}

      <FilterGroup legend="Talle">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.1em] text-stone">Mi talle:</span>
          {mySize ? (
            <button type="button" onClick={() => rememberSize(mySize)} className={cn("border px-2 py-1 text-[10px] font-semibold uppercase", filters.talle === mySize ? "border-ink bg-ink text-paper" : "border-line hover:border-ink")}>
              {mySize}
            </button>
          ) : (
            <span className="text-[10px] text-stone">elegí uno abajo</span>
          )}
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => rememberSize(size)}
              aria-pressed={filters.talle === size}
              className={cn(
                "border py-2 text-[11px] font-medium transition",
                filters.talle === size ? "border-ink bg-ink text-paper" : "border-line hover:border-ink",
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup legend="Color">
        <div className="flex flex-wrap gap-2.5">
          {colors.map((color) => (
            <button
              key={color.slug}
              type="button"
              onClick={() => setFilter("color", color.slug)}
              title={color.name}
              aria-label={color.name}
              aria-pressed={filters.color === color.slug}
              className={cn(
                "h-7 w-7 rounded-full border border-line transition",
                filters.color === color.slug && "ring-2 ring-ink ring-offset-2 ring-offset-paper",
              )}
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
        {filters.color && <p className="mt-2 text-[11px] text-stone">{colors.find((color) => color.slug === filters.color)?.name}</p>}
      </FilterGroup>

      {fits.length > 1 && (
        <FilterGroup legend="Calce">
          <div className="flex flex-wrap gap-1.5">
            {fits.map((fit) => (
              <button
                key={fit}
                type="button"
                onClick={() => setFilter("calce", fit)}
                aria-pressed={filters.calce === fit}
                className={cn("border px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.06em] transition", filters.calce === fit ? "border-ink bg-ink text-paper" : "border-line hover:border-ink")}
              >
                {FIT_LABELS[fit] ?? fit}
              </button>
            ))}
          </div>
        </FilterGroup>
      )}

      <FilterGroup legend="Precio">
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => (
            <FilterButton key={range.value} active={filters.precio === range.value} onClick={() => setFilter("precio", range.value)}>
              {range.label}
            </FilterButton>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup legend="Disponibilidad">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm">
          <input
            type="checkbox"
            checked={filters.disp === "stock"}
            onChange={() => setFilter("disp", "stock")}
            className="h-4 w-4 accent-ink"
          />
          Solo productos con stock
        </label>
      </FilterGroup>
    </div>
  );

  return (
    <div>
      <header className="container-x border-b border-line pb-8 pt-10 md:pb-12 md:pt-14">
        <p className="eyebrow text-stone">{eyebrow}</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="display-xl">{title}</h1>
            {description && <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone">{description}</p>}
            {headerExtra && <div className="mt-6">{headerExtra}</div>}
          </div>
          <p className="pb-1 text-xs uppercase tracking-[0.12em] text-stone">
            {filtered.length} {filtered.length === 1 ? "producto" : "productos"}
          </p>
        </div>
      </header>

      <div className="container-x py-8 md:py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
          <aside className="hidden w-[240px] shrink-0 lg:block" aria-label="Filtros">
            <div className="sticky top-24">
              {filterContent}
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setDrawerOpen(true)} className="btn btn-secondary h-10 min-h-0 gap-2 px-3 lg:hidden">
                  <FilterIcon className="h-4 w-4" />
                  Filtros{activeCount > 0 ? ` (${activeCount})` : ""}
                </button>
                <div className="hidden flex-wrap gap-2 lg:flex">
                  {chips.map((chip) => (
                    <button key={chip.key} type="button" onClick={() => setFilters((current) => ({ ...current, [chip.key]: "" }))} className="flex items-center gap-1.5 border border-line px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.08em] transition hover:border-ink">
                      {chip.label}
                      <CloseIcon className="h-3 w-3" />
                    </button>
                  ))}
                  {hasFilters && (
                    <button type="button" onClick={clearAll} className="px-2 py-1.5 text-[10px] uppercase tracking-[0.08em] underline underline-offset-4">
                      Limpiar todo
                    </button>
                  )}
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs">
                <span className="text-stone">Ordenar</span>
                <select
                  value={filters.orden}
                  onChange={(event) => setFilters((current) => ({ ...current, orden: event.target.value }))}
                  className="border border-line bg-transparent py-1.5 pl-2 pr-6 text-xs focus:border-ink focus:outline-none"
                  aria-label="Ordenar productos"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 lg:hidden">
              {chips.map((chip) => (
                <button key={chip.key} type="button" onClick={() => setFilters((current) => ({ ...current, [chip.key]: "" }))} className="flex items-center gap-1.5 border border-line px-2.5 py-1.5 text-[10px] uppercase tracking-[0.06em]">
                  {chip.label} <CloseIcon className="h-3 w-3" />
                </button>
              ))}
              {hasFilters && (
                <button type="button" onClick={clearAll} className="px-2 text-[10px] uppercase underline underline-offset-4">
                  Limpiar
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <p className="display-sm">No hay productos con esos filtros</p>
                <p className="mt-3 max-w-sm text-sm text-stone">Probá quitando algún filtro o revisá otra categoría. Si buscás algo puntual, escribinos.</p>
                <button type="button" onClick={clearAll} className="btn btn-secondary mt-6">Limpiar filtros</button>
              </div>
            ) : (
              <>
                <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 md:gap-x-4 md:gap-y-12">
                  {filtered.slice(0, visible).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                {visible < filtered.length && (
                  <div className="mt-12 flex flex-col items-center gap-3">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-stone">
                      Mostrando {Math.min(visible, filtered.length)} de {filtered.length}
                    </p>
                    <button type="button" onClick={() => setVisible((current) => current + 8)} className="btn btn-secondary min-w-[220px]">
                      Cargar más
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-[75] lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
          <button type="button" aria-label="Cerrar filtros" className="absolute inset-0 bg-night/70" onClick={() => setDrawerOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 max-h-[88vh] overflow-y-auto border-t border-line bg-paper p-5 animate-slide-up">
            <div className="mb-6 flex items-center justify-between">
              <p className="font-display text-xl">Filtros</p>
              <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Cerrar" className="-mr-2 p-2">
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            {filterContent}
            <div className="mt-8 flex gap-2 pb-2">
              <button type="button" onClick={clearAll} className="btn btn-secondary flex-1">Limpiar</button>
              <button type="button" onClick={() => setDrawerOpen(false)} className="btn btn-primary flex-1">
                Ver {filtered.length} productos
              </button>
            </div>
          </div>
        </div>
      )}

      {mySize && !filters.talle && (
        <div className="fixed bottom-20 left-4 z-20 lg:hidden">
          <button
            type="button"
            onClick={() => setFilters((current) => ({ ...current, talle: mySize }))}
            className="border border-ink bg-paper px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] shadow-sm"
          >
            Ver mi talle ({mySize})
          </button>
        </div>
      )}
    </div>
  );
}

function FilterGroup({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="eyebrow mb-3 text-ink">{legend}</legend>
      {children}
    </fieldset>
  );
}

function FilterButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "block w-full border-b border-line py-1.5 text-left text-sm transition hover:text-rust",
        active && "font-semibold text-rust",
      )}
    >
      {children}
    </button>
  );
}

export const priceLabel = (value: number) => formatPrice(value);
