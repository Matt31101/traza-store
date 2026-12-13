import { cn } from "@/lib/format";

export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group flex h-[31px] items-center overflow-hidden border-y border-line bg-paper-deep/90 text-ink",
        className,
      )}
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {items.map((item, index) => (
              <span key={`${copy}-${index}`} className="flex items-center whitespace-nowrap">
                <span className="px-7 text-[12px] font-medium uppercase leading-none tracking-[0.12em]">{item}</span>
                <span className="text-stone" aria-hidden="true">
                  *
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
