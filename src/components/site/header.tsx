"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { helpLinks, mainNav, site, whatsappLink } from "@/lib/config";
import { categories } from "@/lib/data/categories";
import { useCart } from "@/lib/cart-context";
import { Logo } from "@/components/site/logo";
import { SearchOverlay } from "@/components/site/search-overlay";
import {
  BagIcon,
  ChevronRightIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
  WhatsappIcon,
} from "@/components/ui/icons";

type Panel = "tienda" | "ayuda" | null;

export function Header() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [panel, setPanel] = useState<Panel>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setPanel(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPanel(null);
        setMobileOpen(false);
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/tienda") return ["/tienda", "/categoria", "/producto", "/coleccion", "/colecciones"].some((path) => pathname.startsWith(path));
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="glass sticky top-0 z-40 border-b border-line">
        <div
          className="container-x relative flex h-16 items-center justify-between gap-4 md:h-[76px]"
          onMouseLeave={() => setPanel(null)}
        >
          <div className="flex items-center gap-1 md:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="-ml-2 p-2 lg:hidden"
              aria-label="Abrir menú"
              aria-expanded={mobileOpen}
            >
              <MenuIcon className="h-5.5 w-5.5" />
            </button>
            <Logo />
            <nav className="ml-8 hidden items-center gap-6 lg:flex" aria-label="Navegación principal">
              {mainNav.map((item) => {
                const hasPanel = item.label === "Tienda" || item.label === "Ayuda";
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="nav-link"
                    data-active={isActive(item.href)}
                    onMouseEnter={() => setPanel(item.label === "Tienda" ? "tienda" : item.label === "Ayuda" ? "ayuda" : null)}
                    onFocus={() => setPanel(item.label === "Tienda" ? "tienda" : item.label === "Ayuda" ? "ayuda" : null)}
                    aria-haspopup={hasPanel ? "true" : undefined}
                    aria-expanded={hasPanel ? panel === (item.label === "Tienda" ? "tienda" : "ayuda") : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-0.5 md:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2.5 transition hover:text-rust"
              aria-label="Buscar"
            >
              <SearchIcon className="h-5 w-5" />
            </button>
            <Link href="/cuenta" className="hidden p-2.5 transition hover:text-rust sm:block" aria-label="Mi cuenta">
              <UserIcon className="h-5 w-5" />
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative p-2.5 transition hover:text-rust"
              aria-label={`Abrir carrito, ${count} ${count === 1 ? "producto" : "productos"}`}
            >
              <BagIcon className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute right-0 top-0 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-rust px-1 text-[10px] font-semibold leading-none text-paper">
                  {count}
                </span>
              )}
            </button>
          </div>

          {panel && (
            <div
              className="absolute left-0 right-0 top-full hidden border-b border-line bg-paper shadow-[0_18px_40px_-24px_rgba(0,0,0,0.25)] lg:block"
              onMouseEnter={() => setPanel(panel)}
            >
              <div className="container-x py-10">
                {panel === "tienda" ? (
                  <div className="grid grid-cols-12 gap-10">
                    <div className="col-span-3">
                      <p className="eyebrow text-stone">Por silueta</p>
                      <ul className="mt-5 space-y-3">
                        {categories.map((category) => (
                          <li key={category.slug}>
                            <Link
                              href={`/categoria/${category.slug}`}
                              className="group flex items-baseline justify-between gap-4 text-xl tracking-tight"
                            >
                              <span className="font-display">{category.name}</span>
                              <ChevronRightIcon className="h-4 w-4 -translate-x-1 text-stone opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-span-3 border-l border-line pl-10">
                      <p className="eyebrow text-stone">Colecciones</p>
                      <ul className="mt-5 space-y-2.5 text-sm">
                        <li><Link className="link-underline" href="/coleccion/nuevo-ingreso">Nuevo ingreso</Link></li>
                        <li><Link className="link-underline" href="/coleccion/esenciales">Esenciales</Link></li>
                        <li><Link className="link-underline" href="/coleccion/denim">Denim</Link></li>
                        <li><Link className="link-underline" href="/coleccion/invierno">Invierno</Link></li>
                        <li><Link className="link-underline" href="/coleccion/verano">Verano</Link></li>
                        <li><Link className="link-underline" href="/coleccion/basicos">Básicos</Link></li>
                      </ul>
                    </div>
                    <Link href="/coleccion/nuevo-ingreso" className="group col-span-6 grid grid-cols-2 overflow-hidden rounded-[16px] border border-line bg-paper-deep">
                      <div className="relative aspect-[4/5]">
                        <Image
                          src="/images/models/pexels-41122846.jpg"
                          alt="Modelo con blazer y jean recto en una calle de Mar del Plata"
                          fill
                          sizes="(min-width:1024px) 20vw, 40vw"
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-col justify-between p-6">
                        <p className="eyebrow text-stone">Diciembre 2026</p>
                        <div>
                          <p className="display-sm">Nuevo<br />ingreso</p>
                          <p className="mt-3 max-w-[220px] text-sm text-stone">La cápsula que acaba de llegar al local.</p>
                          <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
                            Ver colección <ChevronRightIcon className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-12 gap-10">
                    <div className="col-span-4">
                      <p className="eyebrow text-stone">Ayuda</p>
                      <ul className="mt-5 space-y-2.5">
                        {helpLinks.map((link) => (
                          <li key={link.href}>
                            <Link href={link.href} className="link-underline text-sm">{link.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-span-4">
                      <p className="eyebrow text-stone">Envíos y pagos</p>
                      <ul className="mt-5 space-y-2.5 text-sm text-stone">
                        <li>Envío gratis desde $200.000</li>
                        <li>20% OFF pagando por transferencia</li>
                        <li>3 y 6 cuotas sin interés</li>
                        <li>Retiro gratis en 4 locales</li>
                      </ul>
                    </div>
                    <div className="col-span-4 bg-ink p-8 text-paper">
                      <p className="eyebrow text-paper/70">Atención personalizada</p>
                      <p className="mt-4 font-display text-2xl leading-none text-paper">¿No sabés qué talle pedir?</p>
                      <p className="mt-3 text-sm text-paper/75">Escribinos y te ayudamos a elegir.</p>
                      <a href={whatsappLink("Hola TRAZA, necesito ayuda con un talle.")} target="_blank" rel="noreferrer" className="btn btn-dark mt-6 w-full">
                        Escribir por WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      {mobileOpen && (
        <div className="fixed inset-0 z-[80] flex flex-col bg-paper animate-fade-in lg:hidden" role="dialog" aria-modal="true" aria-label="Menú">
          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <Logo onClick={() => setMobileOpen(false)} />
            <button type="button" onClick={() => setMobileOpen(false)} aria-label="Cerrar menú" className="-mr-2 p-2">
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 pb-10 pt-8">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              className="flex w-full items-center gap-3 border border-line px-4 py-3 text-left text-sm text-stone"
            >
              <SearchIcon className="h-4 w-4" />
              Buscar en TRAZA
            </button>

            <nav className="mt-8" aria-label="Navegación móvil">
              <ul className="space-y-1">
                {mainNav.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between border-b border-line py-3.5 font-display text-3xl leading-none tracking-tight"
                    >
                      {item.label}
                      <ChevronRightIcon className="h-4 w-4 text-stone" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2">
              {helpLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="py-1 text-sm text-stone">
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <Link href="/cuenta" onClick={() => setMobileOpen(false)} className="btn btn-secondary w-full">
                <UserIcon className="h-4 w-4" /> Mi cuenta
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-primary w-full">
                <WhatsappIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>

            <p className="mt-8 text-xs leading-relaxed text-stone">
              {site.address}
              <br />
              {site.hours}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
