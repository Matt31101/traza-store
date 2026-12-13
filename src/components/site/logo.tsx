import Link from "next/link";

export function Logo({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link href="/" aria-label="TRAZA — Inicio" className={`inline-flex items-baseline leading-none ${className}`} onClick={onClick}>
      <span className="font-sans text-[18px] font-bold uppercase leading-none tracking-[0.06em]">
        Traza
        <sup className="ml-[1px] align-super font-sans text-[8px] font-bold leading-none opacity-70">.</sup>
      </span>
    </Link>
  );
}
