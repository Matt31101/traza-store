import type { Store } from "./types";

export const site = {
  name: "TRAZA",
  legalName: "Traza Indumentaria S.R.L.",
  /** `true` mientras el sitio corre con datos de ejemplo: muestra avisos de demo y omite calificaciones en el SEO. */
  isDemo: true,
  tagline: "Indumentaria urbana",
  claim: "No seguimos la calle. La vestimos.",
  description:
    "Indumentaria urbana de Mar del Plata. Remeras oversize, denim, camperas y básicos pensados para la calle. Envíos a todo el país y retiro en local.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://traza.com.ar",
  /** Prefijo del despliegue cuando el sitio se exporta a una subcarpeta (GitHub Pages). */
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  city: "Mar del Plata",
  province: "Buenos Aires",
  country: "AR",
  whatsapp: "5492235550123",
  whatsappDisplay: "+54 9 223 555-0123",
  email: "hola@traza.com.ar",
  instagram: "https://instagram.com/traza.indumentaria",
  tiktok: "https://tiktok.com/@traza.indumentaria",
  cuit: "30-00000000-0",
  address: "Güemes 3072, Mar del Plata",
  hours: "Lunes a sábado de 10 a 20 h",
} as const;

/** Prefija el basePath del despliegue: para formularios y enlaces nativos que no pasan por `next/link`. */
export const withBasePath = (path: string) => `${site.basePath}${path.startsWith("/") ? path : `/${path}`}`;

/** URL absoluta. En el export estático las rutas se publican con barra final. */
export function siteUrl(path = "/") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const hasExtension = /\.[a-z0-9]{2,6}$/i.test(clean);
  const isQuery = clean.includes("?");
  const normalized = clean === "/" || clean.endsWith("/") || hasExtension || isQuery ? clean : `${clean}/`;
  return `${site.url}${site.basePath}${normalized}`;
}

export const commerce = {
  currency: "ARS",
  freeShippingFrom: 200_000,
  transferDiscount: 0.2,
  installments: 6,
  returnDays: 30,
  firstChangeFree: true,
  transferAlias: "TRAZA.INDUMENTARIA",
  transferCbu: "0000003100012345678901",
  brand: "TRAZA",
} as const;

export const couponCodes: Record<string, { discount: number; label: string }> = {
  TRAZA10: { discount: 0.1, label: "10% en tu primera compra" },
  BIENVENIDA: { discount: 0.15, label: "15% de bienvenida" },
};

export const mainNav = [
  {
    label: "Tienda",
    href: "/tienda",
    panel: {
      title: "Por silueta",
      links: [
        { label: "Remeras", href: "/categoria/remeras" },
        { label: "Buzos y sweaters", href: "/categoria/buzos" },
        { label: "Camperas", href: "/categoria/camperas" },
        { label: "Denim y pantalones", href: "/categoria/denim" },
        { label: "Calzado", href: "/categoria/calzado" },
        { label: "Accesorios", href: "/categoria/accesorios" },
      ],
      featured: {
        label: "Nuevo ingreso",
        text: "La cápsula que acaba de llegar.",
        href: "/coleccion/nuevo-ingreso",
        image: "/images/look-01.jpg",
      },
    },
  },
  { label: "Colecciones", href: "/colecciones" },
  { label: "Adolescentes", href: "/categoria/adolescentes" },
  { label: "Locales", href: "/locales" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Ayuda", href: "/ayuda" },
] as const;

export const helpLinks = [
  { label: "Envíos", href: "/envios" },
  { label: "Cambios y devoluciones", href: "/cambios-y-devoluciones" },
  { label: "Guía de talles", href: "/guia-de-talles" },
  { label: "Preguntas frecuentes", href: "/faq" },
  { label: "Contacto", href: "/contacto" },
  { label: "Seguí tu pedido", href: "/seguimiento" },
];

export const stores: Store[] = [
  {
    id: "guemes-3072",
    name: "Güemes 3072",
    line: "Casa central",
    address: "Güemes 3072",
    city: "Mar del Plata",
    hours: "Lun a sáb · 10 a 20 h",
    phone: "+54 9 223 555-0123",
    mapsUrl: "https://maps.google.com/?q=Guemes+3072+Mar+del+Plata",
    pickup: true,
    image: "/images/store-01.jpg",
  },
  {
    id: "guemes-3184",
    name: "Güemes 3184",
    line: "Línea adolescentes",
    address: "Güemes 3184",
    city: "Mar del Plata",
    hours: "Lun a sáb · 10 a 20 h",
    phone: "+54 9 223 555-0124",
    mapsUrl: "https://maps.google.com/?q=Guemes+3184+Mar+del+Plata",
    pickup: true,
    image: "/images/category-teen.jpg",
  },
  {
    id: "rivadavia-2663",
    name: "Rivadavia 2663",
    line: "Local de cambios",
    address: "Rivadavia 2663",
    city: "Mar del Plata",
    hours: "Lun a sáb · 10 a 20 h",
    phone: "+54 9 223 555-0125",
    mapsUrl: "https://maps.google.com/?q=Rivadavia+2663+Mar+del+Plata",
    pickup: true,
    image: "/images/look-02.jpg",
  },
  {
    id: "colon-2239",
    name: "Colón 2239",
    line: "Denim & básicos",
    address: "Colón 2239",
    city: "Mar del Plata",
    hours: "Lun a sáb · 10 a 20 h",
    phone: "+54 9 223 555-0126",
    mapsUrl: "https://maps.google.com/?q=Colon+2239+Mar+del+Plata",
    pickup: true,
    image: "/images/look-03.jpg",
  },
];

export const announcements = [
  "Envío gratis desde $200.000",
  "20% OFF pagando por transferencia",
  "3 y 6 cuotas sin interés",
  "Retiro gratis en 4 locales de Mar del Plata",
];

export const whatsappLink = (message = "Hola TRAZA, quería hacer una consulta.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
