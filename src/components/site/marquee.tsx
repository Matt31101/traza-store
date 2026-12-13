import { cn } from "@/lib/format";

export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden border-y border-rust/30 bg-rust py-3 text-paper", className)}>
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {items.map((item, index) => (
              <span key={`${copy}-${index}`} className="flex items-center whitespace-nowrap">
                <span className="px-6 text-[11px] font-medium uppercase tracking-[0.18em]">{item}</span>
                <span className="text-paper/50">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
