"use client";

import { useState } from "react";
import { CheckIcon } from "@/components/ui/icons";
import { postApi } from "@/lib/api-client";

const TOPICS = [
  { value: "pedido", label: "Mi pedido" },
  { value: "talle", label: "Talles" },
  { value: "cambio", label: "Cambio o devolución" },
  { value: "mayorista", label: "Mayorista" },
  { value: "otro", label: "Otro" },
];

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", topic: "pedido", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const update = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (status === "error") setStatus("idle");
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    try {
      const { ok, data } = await postApi<{ ok?: boolean; message?: string }>("/api/contact", form);
      if (!ok || !data.ok) throw new Error(data.message ?? "No pudimos enviar el mensaje.");
      setStatus("success");
      setFeedback(data.message ?? "Recibimos tu mensaje.");
      setForm({ name: "", email: "", phone: "", topic: "pedido", message: "" });
    } catch (caught) {
      setStatus("error");
      setFeedback(caught instanceof Error ? caught.message : "Probá de nuevo en unos segundos.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-line p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-ink text-paper">
          <CheckIcon className="h-6 w-6" />
        </span>
        <p className="display-sm mt-4">Mensaje enviado.</p>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-stone">{feedback}</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-secondary mt-6">
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">Nombre</label>
          <input id="contact-name" required value={form.name} onChange={(event) => update("name", event.target.value)} className="field" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="contact-email" className="field-label">Email</label>
          <input id="contact-email" type="email" required value={form.email} onChange={(event) => update("email", event.target.value)} className="field" autoComplete="email" />
        </div>
        <div>
          <label htmlFor="contact-phone" className="field-label">Teléfono (opcional)</label>
          <input id="contact-phone" type="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} className="field" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="contact-topic" className="field-label">Motivo</label>
          <select id="contact-topic" value={form.topic} onChange={(event) => update("topic", event.target.value)} className="field">
            {TOPICS.map((topic) => (
              <option key={topic.value} value={topic.value}>{topic.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="field-label">Mensaje</label>
        <textarea id="contact-message" required rows={6} value={form.message} onChange={(event) => update("message", event.target.value)} className="field" placeholder="Contanos qué necesitás. Si es por un pedido, incluí el número TZ-." />
      </div>
      {status === "error" && <p role="alert" className="text-xs text-rust">{feedback}</p>}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xs text-[11px] leading-relaxed text-stone">
          Usamos tus datos solo para responderte. No los compartimos con terceros.
        </p>
        <button type="submit" disabled={status === "loading"} className="btn btn-primary min-w-[180px]">
          {status === "loading" ? "Enviando…" : "Enviar mensaje"}
        </button>
      </div>
    </form>
  );
}
