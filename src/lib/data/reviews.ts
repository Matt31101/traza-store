import type { Review } from "../types";

/**
 * Reseñas de demostración. En producción se reemplazan por las reseñas
 * de compras confirmadas (tabla `reviews` de Supabase o el proveedor que uses).
 */
export const reviews: Review[] = [
  {
    id: "r-01",
    author: "Sofía M.",
    city: "Mar del Plata",
    rating: 5,
    text: "Compré un jean baggy y llegó en 24 horas. El calce es tal cual la guía de talles y la atención por WhatsApp fue inmediata.",
    date: "2026-11-28",
    product: "Jean Baggy 663",
  },
  {
    id: "r-02",
    author: "Tomás R.",
    city: "CABA",
    rating: 5,
    text: "La campera moto es un golazo. Pedí talle L y me quedó perfecta. Ya quiero la segunda.",
    date: "2026-11-19",
    product: "Campera Moto Sombra",
  },
  {
    id: "r-03",
    author: "Camila L.",
    city: "La Plata",
    rating: 5,
    text: "Me encantó que muestren el talle del modelo y las medidas. Compré sin dudar y no tuve que cambiarlo.",
    date: "2026-11-11",
    product: "Buzo Frecuencia",
  },
  {
    id: "r-04",
    author: "Joaquín P.",
    city: "Mar del Plata",
    rating: 5,
    text: "Retiré en Güemes y me lo tenían listo el mismo día. La calidad de la frisa se nota apenas la tocás.",
    date: "2026-10-30",
    product: "Buzo Crew Hueso",
  },
  {
    id: "r-05",
    author: "Martina G.",
    city: "Córdoba",
    rating: 4,
    text: "Muy buena calidad y el envío llegó antes de lo previsto. El talle 12 para mi hijo quedó impecable.",
    date: "2026-10-22",
    product: "Remera Teen Pulso",
  },
  {
    id: "r-06",
    author: "Nicolás F.",
    city: "Rosario",
    rating: 5,
    text: "El 20% por transferencia hace la diferencia. Todo claro desde el checkout, sin sorpresas.",
    date: "2026-10-08",
    product: "Remera Over Bruma",
  },
];

export const reviewSummary = {
  rating: 5,
  count: 196,
};
