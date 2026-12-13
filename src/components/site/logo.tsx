import Link from "next/link";

export function Logo({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link href="/" aria-label="TRAZA — Inicio" className={`inline-flex items-baseline leading-none ${className}`} onClick={onClick}>
      <span className="font-display text-[27px] font-medium leading-none tracking-[-0.02em] md:text-[31px]">
        Traza
      </span>
      <span className="ml-[1px] font-display text-[27px] font-medium leading-none text-rust md:text-[31px]">.</span>
    </Link>
  );
}
