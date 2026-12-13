"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Order } from "@/lib/types";
import { clearSession, getSession, loadOrders, setSession, type Session } from "@/lib/orders";
import { formatPrice, formatShortDate } from "@/lib/format";
import { whatsappLink } from "@/lib/config";
import { ArrowRightIcon, PackageIcon, UserIcon, WhatsappIcon } from "@/components/ui/icons";

export function AccountView() {
  const [session, setLocalSession] = useState<Session | null | undefined>(undefined);
  const [orders, setOrders] = useState<Order[]>([]);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setLocalSession(getSession());
    setOrders(loadOrders());
  }, []);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.includes("@")) {
      setError("Ingresá un email válido.");
      return;
    }
    if (mode === "register" && name.trim().length < 2) {
      setError("Ingresá tu nombre.");
      return;
    }
    const derivedName = name.trim() || email.split("@")[0].replace(/[._-]/g, " ");
    const next = { email: email.trim().toLowerCase(), name: derivedName };
    setSession(next);
    setLocalSession(next);
    setOrders(loadOrders());
    setError("");
  }

  function logout() {
    clearSession();
    setLocalSession(null);
  }

  if (session === undefined) {
    return (
      <div className="container-x py-20">
        <h1 className="sr-only">Mi cuenta</h1>
        <div className="h-8 w-48 animate-pulse bg-paper-deep" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="container-x py-10 md:py-16">
        <div className="grid overflow-hidden border border-line lg:grid-cols-2">
          <div className="relative hidden min-h-[420px] bg-ink p-10 text-paper lg:flex lg:flex-col lg:justify-between">
            <p className="eyebrow text-paper/75">Cuenta TRAZA</p>
            <div>
              <h2 className="display-xl">
                Tus pedidos,
                <br />
                tus talles,
                <br />
                <span className="text-moss">tus datos.</span>
              </h2>
              <ul className="mt-8 space-y-2 text-sm text-paper/75">
                <li>· Historial de compras y seguimiento</li>
                <li>· Checkout más rápido la próxima vez</li>
                <li>· Acceso anticipado a nuevos ingresos</li>
              </ul>
            </div>
            <p className="text-[11px] text-paper/60">Sin letra chica. Podés eliminar tu cuenta cuando quieras.</p>
          </div>

          <div className="p-7 md:p-12">
            <p className="eyebrow text-stone">{mode === "login" ? "Ingresar" : "Crear cuenta"}</p>
            <h1 className="display-lg mt-2">{mode === "login" ? "Hola de nuevo." : "Sumate."}</h1>
            <p className="mt-2 text-xs leading-relaxed text-stone">
              Cuenta de demostración: no se envía ningún email y la sesión queda guardada solo en este navegador.
            </p>

            <form onSubmit={submit} className="mt-6 space-y-4">
              {mode === "register" && (
                <div>
                  <label htmlFor="acc-name" className="field-label">Nombre</label>
                  <input id="acc-name" value={name} onChange={(event) => setName(event.target.value)} className="field" autoComplete="name" />
                </div>
              )}
              <div>
                <label htmlFor="acc-email" className="field-label">Email</label>
                <input id="acc-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="field" autoComplete="email" placeholder="tu@email.com" />
              </div>
              {mode === "login" && (
                <div>
                  <label htmlFor="acc-pass" className="field-label">Contraseña</label>
                  <input id="acc-pass" type="password" className="field" autoComplete="current-password" placeholder="••••••••" />
                  <p className="mt-1 text-[10px] text-stone">En la demo cualquier contraseña funciona.</p>
                </div>
              )}
              {error && <p role="alert" className="text-xs text-rust">{error}</p>}
              <button type="submit" className="btn btn-primary w-full">
                {mode === "login" ? "Ingresar" : "Crear cuenta"}
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
              className="mt-4 text-xs text-stone underline underline-offset-4 hover:text-ink"
            >
              {mode === "login" ? "¿No tenés cuenta? Creá una" : "Ya tengo cuenta, ingresar"}
            </button>

            <div className="mt-8 border-t border-line pt-5 text-xs text-stone">
              <p>
                En producción usamos Supabase Auth con magic link y Google. También podés comprar como invitado, sin cuenta.
              </p>
              <Link href="/tienda" className="inline-flex min-h-6 items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink underline underline-offset-4">
                Seguir comprando <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x py-10 md:py-14">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="eyebrow text-stone">Mi cuenta</p>
          <h1 className="display-lg mt-2">Hola, {session.name.split(" ")[0]}.</h1>
          <p className="mt-1 text-xs text-stone">{session.email}</p>
        </div>
        <button type="button" onClick={logout} className="text-[11px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4">
          Cerrar sesión
        </button>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <section aria-labelledby="mis-pedidos">
          <h2 id="mis-pedidos" className="display-sm">Mis pedidos</h2>
          {orders.length === 0 ? (
            <div className="mt-4 border border-line p-8 text-center">
              <PackageIcon className="mx-auto h-8 w-8 text-stone" />
              <p className="mt-3 text-sm font-medium">Todavía no hiciste pedidos.</p>
              <p className="mt-1 text-xs text-stone">Cuando compres, van a aparecer acá con su seguimiento.</p>
              <Link href="/tienda" className="btn btn-primary mt-5">Ver la tienda</Link>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {orders.map((order) => (
                <li key={order.id}>
                  <Link href={`/pedido?id=${encodeURIComponent(order.id)}`} className="flex flex-wrap items-center gap-4 py-4 transition hover:bg-paper-deep/40">
                    <div className="flex-1">
                      <p className="text-sm font-medium">{order.id}</p>
                      <p className="text-[11px] text-stone">
                        {formatShortDate(order.createdAt)} · {order.items.reduce((total, line) => total + line.qty, 0)} artículos · {order.status}
                      </p>
                    </div>
                    <span className="text-sm">{formatPrice(order.total)}</span>
                    <ArrowRightIcon className="h-4 w-4 text-stone" />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 border border-line p-5">
            <h2 className="eyebrow text-stone">Mi talle</h2>
            <p className="mt-2 text-sm text-stone">
              Guardá tu talle para ver primero lo que tenés disponible. Se recuerda en este dispositivo.
            </p>
            <Link href="/guia-de-talles" className="mt-3 inline-flex text-[11px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4">
              Ver guía de talles
            </Link>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="border border-line p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-paper-deep">
                <UserIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-medium">{session.name}</p>
                <p className="text-[11px] text-stone">Cliente TRAZA</p>
              </div>
            </div>
            <dl className="mt-4 space-y-2 border-t border-line pt-4 text-xs">
              <div className="flex justify-between gap-3"><dt className="text-stone">Email</dt><dd className="truncate text-right">{session.email}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-stone">Pedidos</dt><dd>{orders.length}</dd></div>
            </dl>
          </div>

          <div className="bg-ink p-5 text-paper">
            <p className="eyebrow text-paper/75">Atención personalizada</p>
            <p className="mt-2 text-sm text-paper/80">¿Dudas con un pedido, un cambio o un talle?</p>
            <a href={whatsappLink("Hola TRAZA, escribo desde mi cuenta.")} target="_blank" rel="noreferrer" className="btn btn-dark mt-4 w-full">
              <WhatsappIcon className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
