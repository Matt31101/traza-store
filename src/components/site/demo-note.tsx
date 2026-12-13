import { cn } from "@/lib/format";
import { site } from "@/lib/config";

/**
 * Aviso para el contenido de ejemplo (reseñas, pedidos, métricas).
 * No se renderiza cuando `site.isDemo` es `false`.
 */
export function DemoNote({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  if (!site.isDemo) return null;
  return (
    <p className={cn("border border-line bg-paper-deep/50 px-4 py-3 text-[11px] leading-relaxed text-stone", className)}>
      {children}
    </p>
  );
}
