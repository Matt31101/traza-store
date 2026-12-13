import type { Metadata } from "next";
import Link from "next/link";
import { AdminNav } from "@/components/admin/admin-nav";
import { Logo } from "@/components/site/logo";

export const metadata: Metadata = {
  title: "Administración",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line bg-ink text-paper">
        <div className="flex h-14 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <Logo className="text-paper [&_span:last-child]:text-moss" />
            <span className="border border-paper/30 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-paper/70">
              Admin demo
            </span>
          </div>
          <Link href="/" className="text-[10px] font-semibold uppercase tracking-[0.12em] text-paper/70 transition hover:text-paper">
            ← Volver a la tienda
          </Link>
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[220px_1fr]">
        <aside className="border-b border-line bg-paper-deep/30 p-4 lg:min-h-[calc(100vh-3.5rem)] lg:border-b-0 lg:border-r">
          <p className="mb-3 px-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-stone">Gestión</p>
          <AdminNav />
          <div className="mt-6 border-t border-line px-3 pt-4 text-[10px] leading-relaxed text-stone">
            <p className="font-semibold uppercase tracking-[0.1em] text-ink">Modo demostración</p>
            <p className="mt-1">Los cambios no se guardan en la base de datos. En producción se conecta a Supabase.</p>
          </div>
        </aside>
        <main className="min-w-0 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
