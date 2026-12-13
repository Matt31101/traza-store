import Link from "next/link";
import { adminStats } from "@/lib/data/demo-orders";
import { demoOrders } from "@/lib/data/demo-orders";
import { products, totalStock } from "@/lib/data/products";
import { formatPrice, formatShortDate } from "@/lib/format";
import { ArrowRightIcon, PackageIcon, TruckIcon } from "@/components/ui/icons";

const LOW_STOCK = products
  .map((product) => ({ product, stock: totalStock(product) }))
  .filter((item) => item.stock <= 12)
  .sort((a, b) => a.stock - b.stock)
  .slice(0, 6);

export default function AdminDashboard() {
  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-stone">Panel</p>
          <h1 className="display-sm mt-1">Resumen del negocio</h1>
        </div>
        <p className="text-[11px] text-stone">Datos de demostración · diciembre 2026</p>
      </header>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Ventas del mes", value: formatPrice(adminStats.revenue), note: "+18% vs. mes anterior" },
          { label: "Pedidos", value: String(adminStats.orders), note: "12 pendientes de despacho" },
          { label: "Ticket promedio", value: formatPrice(adminStats.ticket), note: "+4% vs. mes anterior" },
          { label: "Conversión", value: `${adminStats.conversion}%`, note: "Visitas a compra" },
        ].map((card) => (
          <div key={card.label} className="border border-line p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-stone">{card.label}</p>
            <p className="mt-2 font-display text-2xl tracking-tight">{card.value}</p>
            <p className="mt-1 text-[10px] text-stone">{card.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="border border-line">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em]">Últimos pedidos</h2>
            <Link href="/admin/pedidos" className="flex min-h-6 items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-stone hover:text-ink">
              Ver todos <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead>
                <tr className="border-b border-line text-[9px] uppercase tracking-[0.1em] text-stone">
                  <th className="px-4 py-2.5 font-semibold">Pedido</th>
                  <th className="px-4 py-2.5 font-semibold">Cliente</th>
                  <th className="px-4 py-2.5 font-semibold">Fecha</th>
                  <th className="px-4 py-2.5 font-semibold">Estado</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                {demoOrders.slice(0, 6).map((order) => (
                  <tr key={order.id} className="border-b border-line/70 transition hover:bg-paper-deep/30">
                    <td className="px-4 py-3">
                      <Link href={`/pedido?id=${encodeURIComponent(order.id)}`} className="font-medium underline underline-offset-4">{order.id}</Link>
                    </td>
                    <td className="px-4 py-3">{order.customer.firstName} {order.customer.lastName}</td>
                    <td className="px-4 py-3 text-stone">{formatShortDate(order.createdAt)}</td>
                    <td className="px-4 py-3">
                      <span className="border border-line px-1.5 py-0.5 text-[9px] uppercase tracking-[0.06em]">{order.status}</span>
                    </td>
                    <td className="px-4 py-3 text-right">{formatPrice(order.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="border border-line">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em]">Stock bajo</h2>
            <span className="flex items-center gap-1 text-[10px] text-stone"><PackageIcon className="h-3.5 w-3.5" /> {adminStats.lowStock} alertas</span>
          </div>
          <ul className="divide-y divide-line">
            {LOW_STOCK.map(({ product, stock }) => (
              <li key={product.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium">{product.name}</p>
                  <p className="text-[10px] text-stone">{product.category} · {product.sizes[0]}–{product.sizes[product.sizes.length - 1]}</p>
                </div>
                <span className={stock === 0 ? "text-[10px] font-semibold uppercase text-rust" : "text-[10px] font-semibold uppercase text-stone"}>
                  {stock === 0 ? "Agotado" : `${stock} u.`}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Link href="/admin/productos" className="flex items-center justify-between border border-line p-4 transition hover:border-ink">
          <span>
            <span className="block text-xs font-semibold uppercase tracking-[0.1em]">Gestionar productos</span>
            <span className="mt-1 block text-[10px] text-stone">{products.length} publicaciones activas</span>
          </span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
        <Link href="/admin/pedidos" className="flex items-center justify-between border border-line p-4 transition hover:border-ink">
          <span>
            <span className="block text-xs font-semibold uppercase tracking-[0.1em]">Despachar pedidos</span>
            <span className="mt-1 block text-[10px] text-stone">Preparar y marcar como enviado</span>
          </span>
          <TruckIcon className="h-4 w-4" />
        </Link>
        <Link href="/" className="flex items-center justify-between border border-line p-4 transition hover:border-ink">
          <span>
            <span className="block text-xs font-semibold uppercase tracking-[0.1em]">Ver la tienda</span>
            <span className="mt-1 block text-[10px] text-stone">Comprobar la experiencia pública</span>
          </span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
