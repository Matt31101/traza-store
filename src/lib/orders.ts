import type { Order, OrderStatus } from "./types";
import { demoOrders } from "./data/demo-orders";

const ORDERS_KEY = "traza.orders.v1";
const SESSION_KEY = "traza.session.v1";

export type Session = { email: string; name: string };

function safeParse<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

export function loadOrders(): Order[] {
  if (typeof window === "undefined") return [];
  return safeParse<Order[]>(window.localStorage.getItem(ORDERS_KEY)) ?? [];
}

export function saveOrder(order: Order): void {
  if (typeof window === "undefined") return;
  const orders = loadOrders().filter((existing) => existing.id !== order.id);
  window.localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...orders]));
  window.dispatchEvent(new Event("traza:orders"));
}

export function getOrder(id: string): { order: Order; demo: boolean } | undefined {
  const normalized = id.trim().toUpperCase();
  const saved = loadOrders().find((order) => order.id.toUpperCase() === normalized);
  if (saved) return { order: saved, demo: false };
  const demo = demoOrders.find((order) => order.id.toUpperCase() === normalized);
  if (demo) return { order: demo, demo: true };
  return undefined;
}

export function updateOrderStatus(id: string, status: OrderStatus): void {
  if (typeof window === "undefined") return;
  const orders = loadOrders().map((order) => (order.id === id ? { ...order, status } : order));
  window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  window.dispatchEvent(new Event("traza:orders"));
}

export function clearOrders(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ORDERS_KEY);
  window.dispatchEvent(new Event("traza:orders"));
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  return safeParse<Session>(window.localStorage.getItem(SESSION_KEY));
}

export function setSession(session: Session): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event("traza:session"));
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event("traza:session"));
}
