import { commerce, couponCodes } from "./config";

export type ShippingOption = {
  id: "domicilio" | "retiro";
  label: string;
  detail: string;
  price: number;
  eta: string;
};

export function normalizePostalCode(value: string): string {
  return value.replace(/\s+/g, "").toUpperCase();
}

export function isValidPostalCode(value: string): boolean {
  return /^[A-Z]?\d{4}[A-Z]{0,3}$/.test(normalizePostalCode(value));
}

export function isFreeShipping(subtotal: number): boolean {
  return subtotal >= commerce.freeShippingFrom;
}

type Zone = { label: string; price: number; eta: string };

function zoneFor(postalCode: string): Zone {
  const cp = normalizePostalCode(postalCode);
  if (cp.startsWith("76")) {
    return { label: "Mar del Plata", price: 4_900, eta: "24 a 48 h" };
  }
  if (cp.startsWith("C")) {
    return { label: "CABA", price: 6_900, eta: "2 a 4 días hábiles" };
  }
  if (cp.startsWith("B")) {
    return { label: "GBA", price: 8_900, eta: "3 a 5 días hábiles" };
  }
  if (/^(A|Y|W|X|Z|T)/.test(cp)) {
    return { label: "Norte y Litoral", price: 12_900, eta: "5 a 7 días hábiles" };
  }
  if (/^(Q|R|S|U|V|E|H)/.test(cp)) {
    return { label: "Patagonia", price: 13_900, eta: "5 a 8 días hábiles" };
  }
  return { label: "Centro y Cuyo", price: 10_900, eta: "4 a 6 días hábiles" };
}

export function getShippingOptions(postalCode: string, subtotal: number): ShippingOption[] {
  const zone = zoneFor(postalCode);
  const free = isFreeShipping(subtotal);
  return [
    {
      id: "domicilio",
      label: `Envío a domicilio · ${zone.label}`,
      detail: "Andreani a domicilio con seguimiento",
      price: free ? 0 : zone.price,
      eta: free ? "Gratis · " + zone.eta : zone.eta,
    },
    {
      id: "retiro",
      label: "Retiro en local",
      detail: "Sin costo en cualquiera de nuestros 4 locales",
      price: 0,
      eta: "Listo en 24 h",
    },
  ];
}

export function resolveCoupon(code: string): { discount: number; label: string } | null {
  return couponCodes[code.trim().toUpperCase()] ?? null;
}

const COUPON_KEY = "traza.coupon.v1";

/** Guarda el cupón aplicado en el carrito para que el checkout lo use. */
export function saveCoupon(code: string): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(COUPON_KEY, code.trim().toUpperCase());
}

export function loadCoupon(): string {
  if (typeof window === "undefined") return "";
  return window.sessionStorage.getItem(COUPON_KEY) ?? "";
}

export function clearCoupon(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(COUPON_KEY);
}

export function orderTotals(subtotal: number, discountRate = 0, shippingCost = 0) {
  const discount = Math.round(subtotal * discountRate);
  const taxable = subtotal - discount;
  return {
    discount,
    shippingCost,
    total: Math.max(0, taxable + shippingCost),
  };
}
