import type { CartItem, Order, OrderStatus } from "../types";
import { getProduct } from "./products";

function item(slug: string, size: string, colorSlug: string, qty: number): CartItem {
  const product = getProduct(slug);
  if (!product) throw new Error(`Producto inexistente en seed: ${slug}`);
  const color = product.colors.find((option) => option.slug === colorSlug) ?? product.colors[0];
  return {
    variantId: `${slug}-${colorSlug}-${size}`,
    productSlug: slug,
    name: product.name,
    image: product.images[0].src,
    price: product.price,
    size,
    colorName: color.name,
    colorSlug: color.slug,
    qty,
    maxQty: product.stock[`${colorSlug}:${size}`] ?? 0,
  };
}

function order(
  id: string,
  createdAt: string,
  status: OrderStatus,
  customer: Order["customer"],
  items: CartItem[],
  shippingCost: number,
  payment: Order["payment"],
): Order {
  const subtotal = items.reduce((total, line) => total + line.price * line.qty, 0);
  return {
    id,
    createdAt,
    status,
    customer,
    items,
    subtotal,
    discount: 0,
    shippingCost,
    total: subtotal + shippingCost,
    shippingMethod: "domicilio",
    address: "Av. Colón 1234, 4° B",
    city: "Mar del Plata",
    province: "Buenos Aires",
    postalCode: "7600",
    payment,
  };
}

export const demoOrders: Order[] = [
  order(
    "TZ-9K2A1",
    "2026-12-11T14:20:00.000Z",
    "pendiente",
    { firstName: "Lucía", lastName: "Fernández", email: "lucia.f@demo.com", phone: "223 555-0101", dni: "38.111.222" },
    [item("jean-baggy-663", "40", "azul-claro", 1), item("remera-over-bruma", "S", "negro", 2)],
    0,
    "transferencia",
  ),
  order(
    "TZ-9J7B4",
    "2026-12-11T10:05:00.000Z",
    "pagado",
    { firstName: "Bruno", lastName: "Aguirre", email: "bruno.a@demo.com", phone: "223 555-0102", dni: "35.444.555" },
    [item("campera-moto-sombra", "L", "negro", 1)],
    4_900,
    "mercadopago",
  ),
  order(
    "TZ-9H3C8",
    "2026-12-10T18:40:00.000Z",
    "preparando",
    { firstName: "Micaela", lastName: "Ruiz", email: "mica.r@demo.com", phone: "223 555-0103", dni: "40.222.333" },
    [item("buzo-frecuencia", "M", "gris-perla", 1), item("anteojos-solar-90", "U", "tinta", 1)],
    0,
    "gocuotas",
  ),
  order(
    "TZ-9G9D2",
    "2026-12-09T09:15:00.000Z",
    "enviado",
    { firstName: "Thiago", lastName: "Pereyra", email: "thiago.p@demo.com", phone: "11 5555-0104", dni: "37.888.999" },
    [item("zapatilla-court-90", "42", "arena", 1), item("remera-boxy-distrito", "M", "negro", 1)],
    8_900,
    "mercadopago",
  ),
  order(
    "TZ-9F1E6",
    "2026-12-08T16:30:00.000Z",
    "entregado",
    { firstName: "Valentina", lastName: "Sosa", email: "valen.s@demo.com", phone: "223 555-0105", dni: "39.777.888" },
    [item("campera-denim-ruta", "S", "azul", 1)],
    0,
    "transferencia",
  ),
  order(
    "TZ-9D4F7",
    "2026-12-07T12:10:00.000Z",
    "entregado",
    { firstName: "Franco", lastName: "Medina", email: "franco.m@demo.com", phone: "223 555-0106", dni: "33.222.111" },
    [item("buzo-teen-base", "14", "crudo", 2), item("remera-teen-pulso", "12", "negro", 1)],
    4_900,
    "gocuotas",
  ),
  order(
    "TZ-9C8G3",
    "2026-12-06T11:45:00.000Z",
    "entregado",
    { firstName: "Agustina", lastName: "López", email: "agus.l@demo.com", phone: "223 555-0107", dni: "41.555.666" },
    [item("jean-mom-186", "38", "gris-nevado", 1), item("zapatilla-high-top", "38", "blanco", 1)],
    0,
    "transferencia",
  ),
  order(
    "TZ-9B2H9",
    "2026-12-05T20:00:00.000Z",
    "entregado",
    { firstName: "Ignacio", lastName: "Castro", email: "igna.c@demo.com", phone: "223 555-0108", dni: "36.999.000" },
    [item("buzo-crew-hueso", "L", "crudo", 1), item("rinonera-nodo", "U", "negro", 1)],
    4_900,
    "mercadopago",
  ),
];

export const adminStats = {
  revenue: 8_742_300,
  orders: 128,
  ticket: 68_300,
  conversion: 3.4,
  lowStock: 6,
};
