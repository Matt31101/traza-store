import { commerce } from "./config";

const numberFormatter = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });

export function formatPrice(value: number): string {
  return `$ ${numberFormatter.format(Math.round(value))}`;
}

export function formatInstallment(value: number, months = commerce.installments): string {
  return `${months} cuotas sin interés de ${formatPrice(value / months)}`;
}

export function transferPrice(value: number): number {
  return Math.round(value * (1 - commerce.transferDiscount));
}

export function discountedPrice(value: number, rate: number): number {
  return Math.round(value * (1 - rate));
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function formatShortDate(value: string): string {
  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
  }).format(new Date(value));
}

export const orderId = (): string => {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const random = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `TZ-${stamp}${random}`;
};
