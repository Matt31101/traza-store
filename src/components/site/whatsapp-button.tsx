"use client";

import { usePathname } from "next/navigation";
import { whatsappLink } from "@/lib/config";
import { WhatsappIcon } from "@/components/ui/icons";

export function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin") || pathname.startsWith("/checkout")) return null;
  const onProduct = pathname.startsWith("/producto");

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribinos por WhatsApp"
      className={`fixed right-4 z-30 flex h-12 items-center gap-2 rounded-full bg-ink pl-4 pr-5 text-paper shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] transition hover:bg-rust md:right-6 ${
        onProduct ? "bottom-24 md:bottom-6" : "bottom-5 md:bottom-6"
      }`}
    >
      <WhatsappIcon className="h-5 w-5" />
      <span className="hidden text-[11px] font-semibold uppercase tracking-[0.12em] sm:block">Hablemos</span>
    </a>
  );
}
