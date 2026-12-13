"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Order, OrderStatus } from "@/lib/types";
import { demoOrders } from "@/lib/data/demo-orders";
import { loadOrders } from "@/lib/orders";
import { formatPrice, formatShortDate } from "@/lib/format";
import { ArrowUpRightIcon, SearchIcon } from "@/components/ui/icons";

const STATUSES: Array<{ value: OrderStatus | "todos"; label: string }> = [
  { value: "todos", label: "Todos" },
  { value: "pendiente", label: "Pendientes" },
  { value: "pagado", label: "Pagados" },
  { value: "preparando", label: "Preparando" },
  { value: "enviado", label: "Enviados" },
  { value: "entregado", label: "Entregados" },
];

const PAYMENT_LABEL: Record<Order["payment"], string> = {
  transferencia: "Transferencia",
  mercadopago: "Mercado Pago",
  gocuotas: "GOcuotas",
};

export function AdminOrders() {
  const [saved, setSaved] = useState<Order[]>([]);
  const [status, setStatus] = useState<OrderStatus | "todos">("todos");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const sync = () => setSaved(loadOrders());
    sync();
    window.addEventListener("traza:orders", sync);
    return () => window.removeEventListener("traza:orders", sync);
  }, []);

  const orders = useMemo(() => {
    const map = new Map<string, Order>();
    [...saved, ...demoOrders].forEach((order) => {
      if (!map.has(order.id)) map.set(order.id, order);
    });
    return [...map.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [saved]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return orders.filter((order) => {
      if (status !== "todos" && order.status !== status) return false;
      if (!term) return true;
      return `${order.id} ${order.customer.firstName} ${order.customer.lastName} ${order.customer.email}`.toLowerCase().includes(term);
    });
  }, [orders, status, query]);

  const counts = useMemo(() => {
    const result: Record<string, number> = { todos: orders.length };
    orders.forEach((order) => {
      result[order.status] = (result[order.status] ?? 0) + 1;
    });
    return result;
  }, [orders]);

  function exportCsv() {
    const header = ["Pedido", "Fecha", "Cliente", "Email", "Pago", "Entrega", "Estado", "Total"];
    const rows = filtered.map((order) => [
      order.id,
      new Date(order.createdAt).toISOString().slice(0, 10),
      `${order.customer.firstName} ${order.customer.lastName}`,
      order.customer.email,
      order.payment,
      order.shippingMethod,
      order.status,
      String(order.total),
    ]);
    const csv = [header, ...rows].map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "traza-pedidos.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-stone">Operación</p>
          <h1 className="display-sm mt-1">Pedidos</h1>
        </div>
        <button type="button" onClick={exportCsv} className="border border-ink px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] transition hover:bg-ink hover:text-paper">
          Exportar CSV
        </button>
      </header>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {STATUSES.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setStatus(item.value)}
            aria-pressed={status === item.value}
            className={
              status === item.value
                ? "bg-ink px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-paper"
                : "border border-line px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-stone transition hover:border-ink hover:text-ink"
            }
          >
            {item.label} {counts[item.value] !== undefined && <span className="opacity-60">({counts[item.value] ?? 0})</span>}
          </button>
        ))}
      </div>

      <label className="relative mt-3 block max-w-xs">
        <span className="sr-only">Buscar pedido</span>
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar por pedido o cliente"
          className="h-10 w-full border border-line bg-transparent pl-9 pr-3 text-xs focus:border-ink focus:outline-none"
        />
      </label>

      <div className="mt-4 overflow-x-auto border border-line">
        <table className="w-full min-w-[820px] text-left text-xs">
          <thead className="bg-paper-deep/40">
            <tr className="border-b border-line text-[9px] uppercase tracking-[0.1em] text-stone">
              <th className="px-3 py-2.5 font-semibold">Pedido</th>
              <th className="px-3 py-2.5 font-semibold">Cliente</th>
              <th className="px-3 py-2.5 font-semibold">Fecha</th>
              <th className="px-3 py-2.5 font-semibold">Pago</th>
              <th className="px-3 py-2.5 font-semibold">Entrega</th>
              <th className="px-3 py-2.5 font-semibold">Estado</th>
              <th className="px-3 py-2.5 text-right font-semibold">Total</th>
              <th className="px-3 py-2.5 text-right font-semibold">Ver</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr key={order.id} className="border-b border-line/70 transition hover:bg-paper-deep/20">
                <td className="px-3 py-2.5 font-medium">{order.id}</td>
                <td className="px-3 py-2.5">
                  <p>{order.customer.firstName} {order.customer.lastName}</p>
                  <p className="text-[10px] text-stone">{order.customer.email}</p>
                </td>
                <td className="px-3 py-2.5 text-stone">{formatShortDate(order.createdAt)}</td>
                <td className="px-3 py-2.5 text-stone">{PAYMENT_LABEL[order.payment]}</td>
                <td className="px-3 py-2.5 text-stone">{order.shippingMethod === "retiro" ? "Retiro" : "Domicilio"}</td>
                <td className="px-3 py-2.5">
                  <span className={order.status === "entregado" ? "bg-ink px-1.5 py-0.5 text-[9px] uppercase tracking-[0.06em] text-paper" : "border border-line px-1.5 py-0.5 text-[9px] uppercase tracking-[0.06em]"}>
                    {order.status}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-right">{formatPrice(order.total)}</td>
                <td className="px-3 py-2.5 text-right">
                  <Link href={`/pedido?id=${encodeURIComponent(order.id)}`} aria-label={`Ver pedido ${order.id}`} className="inline-flex p-1 text-stone transition hover:text-ink">
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <p className="mt-6 border border-line p-8 text-center text-xs text-stone">No hay pedidos con ese filtro.</p>
      )}

      <p className="mt-4 text-[10px] leading-relaxed text-stone">
        Los pedidos que completás en el checkout de este navegador se suman a la lista. El estado se actualiza desde el detalle del pedido en producción (Supabase + webhook de pagos).
      </p>
    </div>
  );
}
