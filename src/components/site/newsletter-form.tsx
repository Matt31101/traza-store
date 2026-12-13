"use client";

import { useState } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import { postApi } from "@/lib/api-client";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    try {
      const { ok, data } = await postApi<{ ok?: boolean; message?: string }>("/api/newsletter", { email });
      if (!ok || !data.ok) throw new Error(data.message ?? "No pudimos suscribirte.");
      setStatus("success");
      setMessage(data.message ?? "Listo. Ya sos parte.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Probá de nuevo en unos segundos.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex items-center gap-3 border border-ink/25 px-4 py-4 text-sm text-ink">
        <CheckIcon className="h-5 w-5 shrink-0 text-rust-soft" />
        <p>{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "" : "max-w-md"}>
      <div className="flex border border-ink/30 focus-within:border-ink">
        <label htmlFor="newsletter-email" className="sr-only">
          Correo electrónico
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="tu@email.com"
          className="h-12 w-full bg-transparent px-4 text-sm text-ink placeholder:text-ink/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="grid w-12 shrink-0 place-items-center bg-ink text-paper transition hover:bg-rust hover:text-paper disabled:opacity-60"
          aria-label="Suscribirme"
        >
          <ArrowRightIcon className="h-5 w-5" />
        </button>
      </div>
      {status === "error" && <p className="mt-2 text-xs text-rust-soft">{message}</p>}
      <p className="mt-3 text-[11px] leading-relaxed text-ink/50">
        Novedades, reposiciones y preventas. Sin spam. Podés darte de baja cuando quieras.
      </p>
    </form>
  );
}
