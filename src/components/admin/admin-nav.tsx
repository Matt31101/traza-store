"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/format";
import { ArrowUpRightIcon, BagIcon, PackageIcon, SlidersIcon } from "@/components/ui/icons";

const items = [
  { href: "/admin", label: "Panel", icon: SlidersIcon, exact: true },
  { href: "/admin/productos", label: "Productos", icon: PackageIcon },
  { href: "/admin/pedidos", label: "Pedidos", icon: BagIcon },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Administración" className="space-y-1">
      {items.map(({ href, label, icon: Icon, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition",
              active ? "bg-ink text-paper" : "text-stone hover:bg-paper-deep/60 hover:text-ink",
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
      <Link
        href="/"
        className="flex items-center gap-3 px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-stone transition hover:bg-paper-deep/60 hover:text-ink"
      >
        <ArrowUpRightIcon className="h-4 w-4" />
        Ver tienda
      </Link>
    </nav>
  );
}
