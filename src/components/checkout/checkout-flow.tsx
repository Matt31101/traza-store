"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { commerce, stores } from "@/lib/config";
import { clearCoupon, getShippingOptions, isValidPostalCode, loadCoupon, resolveCoupon, saveCoupon } from "@/lib/shipping";
import { cn, formatPrice, orderId } from "@/lib/format";
import { saveOrder } from "@/lib/orders";
import { postApi } from "@/lib/api-client";
import type { Order, OrderStatus } from "@/lib/types";
import { CheckIcon, LockIcon, PinIcon, TruckIcon } from "@/components/ui/icons";

type Step = 1 | 2 | 3;
type Payment = Order["payment"];

const STEPS = [
  { id: 1, label: "Datos" },
  { id: 2, label: "Envío" },
  { id: 3, label: "Pago" },
] as const;

const PROVINCES = [
  "Buenos Aires",
  "CABA",
  "Catamarca",
  "Chaco",
  "Chubut",
  "Córdoba",
  "Corrientes",
  "Entre Ríos",
  "Formosa",
  "Jujuy",
  "La Pampa",
  "La Rioja",
  "Mendoza",
  "Misiones",
  "Neuquén",
  "Río Negro",
  "Salta",
  "San Juan",
  "San Luis",
  "Santa Cruz",
  "Santa Fe",
  "Santiago del Estero",
  "Tierra del Fuego",
  "Tucumán",
];

const PAYMENTS: Array<{ id: Payment; label: string; detail: string; badge?: string }> = [
  {
    id: "transferencia",
    label: "Transferencia bancaria",
    detail: "20% OFF sobre el subtotal. Te enviamos los datos por email y confirmamos al acreditar.",
    badge: "-20%",
  },
  {
    id: "mercadopago",
    label: "Mercado Pago",
    detail: "Tarjetas de crédito, débito y dinero en cuenta. 3 y 6 cuotas sin interés.",
    badge: "6 cuotas",
  },
  {
    id: "gocuotas",
    label: "GOcuotas",
    detail: "Pagá en cuotas con tu tarjeta de débito o crédito. Aprobación inmediata.",
  },
];

export function CheckoutFlow() {
  const router = useRouter();
  const { items, subtotal, count, clear, hydrated } = useCart();
  const [step, setStep] = useState<Step>(1);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [couponNotice, setCouponNotice] = useState("");

  // Arrastra el cupón que se aplicó en el carrito.
  useEffect(() => {
    const saved = loadCoupon();
    const match = resolveCoupon(saved);
    if (!match) return;
    setCouponInput(saved);
    setCouponCode(saved);
    setCouponNotice(`Cupón ${saved} aplicado: ${match.label}.`);
  }, []);

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    dni: "",
    shippingMethod: "domicilio" as "domicilio" | "retiro",
    postalCode: "",
    address: "",
    city: "",
    province: "Buenos Aires",
    storeId: stores[0].id,
    payment: "transferencia" as Payment,
    notes: "",
  });

  const update = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setError("");
  };

  const coupon = resolveCoupon(couponCode);
  const shippingOptions = useMemo(
    () => getShippingOptions(form.postalCode || "7600", subtotal),
    [form.postalCode, subtotal],
  );
  const shippingCost = form.shippingMethod === "retiro" ? 0 : shippingOptions[0].price;

  const transferRate = form.payment === "transferencia" ? commerce.transferDiscount : 0;
  const couponRate = coupon?.discount ?? 0;
  const discount = Math.round(subtotal * Math.min(0.9, transferRate + couponRate));
  const total = Math.max(0, subtotal - discount + shippingCost);

  function validateStep1() {
    if (!form.email.includes("@")) return "Ingresá un email válido.";
    if (form.firstName.trim().length < 2) return "Ingresá tu nombre.";
    if (form.lastName.trim().length < 2) return "Ingresá tu apellido.";
    if (form.phone.replace(/\D/g, "").length < 8) return "Ingresá un teléfono válido.";
    if (form.dni.replace(/\D/g, "").length < 7) return "Ingresá un DNI válido.";
    return "";
  }

  function validateStep2() {
    if (form.shippingMethod === "retiro") return "";
    if (!isValidPostalCode(form.postalCode)) return "Ingresá un código postal válido (ej. 7600 o C1425).";
    if (form.address.trim().length < 5) return "Ingresá calle y número.";
    if (form.city.trim().length < 2) return "Ingresá tu localidad.";
    return "";
  }

  function next() {
    const message = step === 1 ? validateStep1() : step === 2 ? validateStep2() : "";
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setStep((current) => (current < 3 ? ((current + 1) as Step) : current));
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function back() {
    setError("");
    setStep((current) => (current > 1 ? ((current - 1) as Step) : current));
  }

  function applyCoupon() {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    const match = resolveCoupon(code);
    if (match) {
      saveCoupon(code);
      setCouponCode(code);
      setCouponNotice(`Cupón ${code} aplicado: ${match.label}.`);
    } else {
      clearCoupon();
      setCouponCode("");
      setCouponNotice("Cupón inválido o vencido.");
    }
  }

  async function submitOrder() {
    const message = validateStep1() || validateStep2();
    if (message) {
      setError(message);
      setStep(1);
      return;
    }
    setSubmitting(true);
    setError("");

    const store = stores.find((item) => item.id === form.storeId) ?? stores[0];
    const id = orderId();
    const status: OrderStatus = form.payment === "transferencia" ? "pendiente" : "pagado";
    const order: Order = {
      id,
      createdAt: new Date().toISOString(),
      status,
      customer: {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        dni: form.dni.trim(),
      },
      items,
      subtotal,
      discount,
      shippingCost,
      total,
      shippingMethod: form.shippingMethod,
      storeName: form.shippingMethod === "retiro" ? store.name : undefined,
      address: form.shippingMethod === "domicilio" ? form.address.trim() : `${store.address}, ${store.city}`,
      city: form.shippingMethod === "domicilio" ? form.city.trim() : store.city,
      province: form.shippingMethod === "domicilio" ? form.province : "Buenos Aires",
      postalCode: form.shippingMethod === "domicilio" ? form.postalCode.trim().toUpperCase() : "7600",
      payment: form.payment,
      couponCode: couponCode || undefined,
    };

    try {
      const { ok, data } = await postApi<{ message?: string }>("/api/checkout", {
        id,
        email: order.customer.email,
        firstName: order.customer.firstName,
        lastName: order.customer.lastName,
        payment: order.payment,
        total: order.total,
        items: order.items.map((line) => ({ variantId: line.variantId, qty: line.qty, size: line.size })),
      });
      if (!ok) throw new Error(data.message ?? "No pudimos procesar el pedido.");
      saveOrder(order);
      clear();
      clearCoupon();
      router.push(`/pedido?id=${encodeURIComponent(id)}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Probá de nuevo en unos segundos.");
      setSubmitting(false);
    }
  }

  if (!hydrated) {
    return (
      <div className="container-x py-20">
        <h1 className="sr-only">Completá tu compra</h1>
        <div className="h-8 w-48 animate-pulse bg-paper-deep" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-x py-16 md:py-24">
        <div className="mx-auto max-w-lg text-center">
          <p className="eyebrow text-stone">Checkout</p>
          <h1 className="display-xl mt-3">No hay nada para pagar.</h1>
          <p className="mt-4 text-sm text-stone">Tu carrito está vacío. Elegí algo de la tienda y volvé.</p>
          <Link href="/tienda" className="btn btn-primary mt-8">Ver la tienda</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x py-8 md:py-12">
      <header className="border-b border-line pb-6">
        <p className="eyebrow text-stone">Checkout seguro</p>
        <h1 className="display-xl mt-2">Completá tu compra.</h1>
      </header>

      <ol className="mt-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] sm:gap-4">
        {STEPS.map((item, index) => (
          <li key={item.id} className="flex flex-1 items-center gap-2 sm:gap-3">
            <span
              className={cn(
                "grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[10px] font-semibold",
                step === item.id && "border-ink bg-ink text-paper",
                step > item.id && "border-ink bg-ink text-paper",
                step < item.id && "border-line text-stone",
              )}
            >
              {step > item.id ? <CheckIcon className="h-3.5 w-3.5" /> : item.id}
            </span>
            <span className={cn("whitespace-nowrap", step === item.id ? "text-ink" : "text-stone")}>{item.label}</span>
            {index < STEPS.length - 1 && <span className="h-px flex-1 bg-line" />}
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div>
          {step === 1 && (
            <section aria-labelledby="step-datos">
              <h2 id="step-datos" className="display-sm">Tus datos</h2>
              <p className="mt-1 text-xs text-stone">Los usamos solo para contactarte por el pedido.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Email" htmlFor="email" className="sm:col-span-2">
                  <input id="email" type="email" autoComplete="email" required value={form.email} onChange={(event) => update("email", event.target.value)} className="field" placeholder="tu@email.com" />
                </Field>
                <Field label="Nombre" htmlFor="firstName">
                  <input id="firstName" autoComplete="given-name" required value={form.firstName} onChange={(event) => update("firstName", event.target.value)} className="field" />
                </Field>
                <Field label="Apellido" htmlFor="lastName">
                  <input id="lastName" autoComplete="family-name" required value={form.lastName} onChange={(event) => update("lastName", event.target.value)} className="field" />
                </Field>
                <Field label="Teléfono" htmlFor="phone">
                  <input id="phone" type="tel" autoComplete="tel" required value={form.phone} onChange={(event) => update("phone", event.target.value)} className="field" placeholder="223 555-0123" />
                </Field>
                <Field label="DNI" htmlFor="dni">
                  <input id="dni" inputMode="numeric" required value={form.dni} onChange={(event) => update("dni", event.target.value)} className="field" placeholder="Sin puntos" />
                </Field>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <Link href="/carrito" className="text-[11px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4">Volver al carrito</Link>
                <button type="button" onClick={next} className="btn btn-primary">Continuar al envío</button>
              </div>
            </section>
          )}

          {step === 2 && (
            <section aria-labelledby="step-envio">
              <h2 id="step-envio" className="display-sm">¿Cómo lo recibís?</h2>
              <div className="mt-5 grid gap-3">
                <button
                  type="button"
                  onClick={() => update("shippingMethod", "domicilio")}
                  aria-pressed={form.shippingMethod === "domicilio"}
                  className={cn("flex items-start gap-3 border p-4 text-left transition", form.shippingMethod === "domicilio" ? "border-ink" : "border-line hover:border-stone")}
                >
                  <TruckIcon className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Envío a domicilio</p>
                    <p className="mt-0.5 text-xs text-stone">
                      {shippingCost === 0 ? "Gratis" : formatPrice(shippingCost)} · Andreani con seguimiento
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => update("shippingMethod", "retiro")}
                  aria-pressed={form.shippingMethod === "retiro"}
                  className={cn("flex items-start gap-3 border p-4 text-left transition", form.shippingMethod === "retiro" ? "border-ink" : "border-line hover:border-stone")}
                >
                  <PinIcon className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Retiro en local · Gratis</p>
                    <p className="mt-0.5 text-xs text-stone">Listo en 24 h. Traé DNI y el número de pedido.</p>
                  </div>
                </button>
              </div>

              {form.shippingMethod === "domicilio" ? (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Código postal" htmlFor="postalCode">
                    <input id="postalCode" autoComplete="postal-code" required value={form.postalCode} onChange={(event) => update("postalCode", event.target.value.toUpperCase())} className="field" placeholder="7600" />
                  </Field>
                  <Field label="Provincia" htmlFor="province">
                    <select id="province" value={form.province} onChange={(event) => update("province", event.target.value)} className="field">
                      {PROVINCES.map((province) => (
                        <option key={province} value={province}>{province}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Calle y número" htmlFor="address" className="sm:col-span-2">
                    <input id="address" autoComplete="street-address" required value={form.address} onChange={(event) => update("address", event.target.value)} className="field" placeholder="Av. Colón 1234, 4° B" />
                  </Field>
                  <Field label="Localidad" htmlFor="city" className="sm:col-span-2">
                    <input id="city" autoComplete="address-level2" required value={form.city} onChange={(event) => update("city", event.target.value)} className="field" placeholder="Mar del Plata" />
                  </Field>
                  {isValidPostalCode(form.postalCode) && (
                    <p className="sm:col-span-2 text-xs text-stone">
                      {shippingOptions[0].label} · {shippingOptions[0].eta}
                    </p>
                  )}
                </div>
              ) : (
                <div className="mt-6 space-y-2">
                  {stores.map((store) => (
                    <label
                      key={store.id}
                      className={cn("flex cursor-pointer items-start gap-3 border p-4 transition", form.storeId === store.id ? "border-ink" : "border-line hover:border-stone")}
                    >
                      <input type="radio" name="store" checked={form.storeId === store.id} onChange={() => update("storeId", store.id)} className="mt-1 h-4 w-4 accent-ink" />
                      <span>
                        <span className="block text-sm font-medium">{store.name}</span>
                        <span className="block text-xs text-stone">{store.address}, {store.city} · {store.hours}</span>
                      </span>
                    </label>
                  ))}
                </div>
              )}

              <Field label="Notas para el pedido (opcional)" htmlFor="notes" className="mt-4">
                <textarea id="notes" rows={3} value={form.notes} onChange={(event) => update("notes", event.target.value)} className="field" placeholder="Timbre, horarios, referencias…" />
              </Field>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button type="button" onClick={back} className="text-[11px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4">Volver</button>
                <button type="button" onClick={next} className="btn btn-primary">Continuar al pago</button>
              </div>
            </section>
          )}

          {step === 3 && (
            <section aria-labelledby="step-pago">
              <h2 id="step-pago" className="display-sm">¿Cómo pagás?</h2>
              <div className="mt-5 space-y-2.5">
                {PAYMENTS.map((payment) => (
                  <label
                    key={payment.id}
                    className={cn("flex cursor-pointer items-start gap-3 border p-4 transition", form.payment === payment.id ? "border-ink" : "border-line hover:border-stone")}
                  >
                    <input type="radio" name="payment" checked={form.payment === payment.id} onChange={() => update("payment", payment.id)} className="mt-1 h-4 w-4 accent-ink" />
                    <span className="flex-1">
                      <span className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium">{payment.label}</span>
                        {payment.badge && <span className="bg-paper-deep px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em]">{payment.badge}</span>}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-stone">{payment.detail}</span>
                    </span>
                  </label>
                ))}
              </div>

              {form.payment === "transferencia" && (
                <div className="mt-4 border border-line bg-paper-deep/40 p-4 text-xs leading-relaxed">
                  <p className="font-semibold uppercase tracking-[0.08em]">Datos para transferir</p>
                  <p className="mt-2 text-stone">Alias: <strong className="text-ink">{commerce.transferAlias}</strong></p>
                  <p className="text-stone">CBU: <strong className="text-ink">{commerce.transferCbu}</strong></p>
                  <p className="mt-2 text-stone">Al confirmar el pedido te enviamos el comprobante por email. Reservamos el stock 24 h.</p>
                </div>
              )}

              <div className="mt-5">
                <label htmlFor="checkout-coupon" className="field-label">Cupón de descuento</label>
                <div className="flex max-w-sm">
                  <input id="checkout-coupon" value={couponInput} onChange={(event) => setCouponInput(event.target.value)} className="field h-11 min-h-0 rounded-none uppercase" placeholder="CÓDIGO" />
                  <button type="button" onClick={applyCoupon} className="shrink-0 border border-l-0 border-ink bg-ink px-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-paper transition hover:bg-rust">
                    Aplicar
                  </button>
                </div>
                {couponNotice && <p className="mt-2 text-[11px] text-stone">{couponNotice}</p>}
              </div>

              <p className="mt-6 flex items-start gap-2 text-[11px] leading-relaxed text-stone">
                <LockIcon className="mt-0.5 h-4 w-4 shrink-0" />
                Al confirmar aceptás los <Link href="/legales" className="underline underline-offset-4">términos y condiciones</Link> y la política de privacidad. Pago protegido y datos cifrados.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button type="button" onClick={back} className="text-[11px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4">Volver</button>
                <button type="button" onClick={submitOrder} disabled={submitting} className="btn btn-primary min-w-[220px]">
                  {submitting ? "Procesando…" : `Confirmar pedido · ${formatPrice(total)}`}
                </button>
              </div>
            </section>
          )}

          {error && (
            <p role="alert" className="mt-4 border border-rust/40 bg-rust/5 px-4 py-3 text-xs text-rust">
              {error}
            </p>
          )}
        </div>

        <aside aria-label="Resumen del pedido">
          <div className="border border-line p-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <p className="display-sm">Tu pedido</p>
              <span className="text-xs text-stone">{count} {count === 1 ? "artículo" : "artículos"}</span>
            </div>
            <ul className="mt-4 max-h-[320px] space-y-4 overflow-y-auto pr-1">
              {items.map((line) => (
                <li key={line.variantId} className="flex gap-3">
                  <div className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden bg-paper-deep">
                    <Image src={line.image} alt={line.name} fill sizes="56px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-[13px] leading-tight">{line.name}</p>
                    <p className="text-[11px] text-stone">{line.colorName} · {line.size} · x{line.qty}</p>
                  </div>
                  <p className="text-xs">{formatPrice(line.price * line.qty)}</p>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between"><span className="text-stone">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              {discount > 0 && (
                <div className="flex justify-between text-rust">
                  <span>Descuento{coupon ? ` · ${couponCode}` : ""}{form.payment === "transferencia" ? " · transferencia" : ""}</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between"><span className="text-stone">Envío</span><span>{shippingCost === 0 ? "Gratis" : formatPrice(shippingCost)}</span></div>
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
              <span className="eyebrow">Total</span>
              <span className="font-display text-3xl">{formatPrice(total)}</span>
            </div>
            <p className="mt-1 text-right text-[10px] text-stone">Precio final en pesos argentinos</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="field-label">{label}</label>
      {children}
    </div>
  );
}
