/**
 * Cliente mínimo para los endpoints de demostración.
 *
 * En un despliegue con servidor (Next.js en Vercel, por ejemplo) hace POST a
 * `/api/*`. En el export estático para GitHub Pages no hay backend, así que
 * resuelve las mismas respuestas en el navegador para que el flujo de compra,
 * newsletter y contacto siga siendo navegable.
 */

export type ApiResult<T> = {
  ok: boolean;
  status: number;
  data: T;
};

const STATIC_DEMO = process.env.NEXT_PUBLIC_STATIC_DEMO === "true";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PAYMENTS = ["transferencia", "mercadopago", "gocuotas"];
const TOPICS = ["pedido", "talle", "cambio", "mayorista", "otro"];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function fail(message: string, status = 422) {
  return { ok: false, status, data: { ok: false, message } };
}

async function mockPost(path: string, body: unknown): Promise<ApiResult<Record<string, unknown>>> {
  const payload = (body ?? {}) as Record<string, unknown>;
  await wait(320);

  if (path === "/api/newsletter") {
    if (typeof payload.email !== "string" || !EMAIL.test(payload.email)) {
      return fail("Ingresá un email válido.");
    }
    return {
      ok: true,
      status: 200,
      data: {
        ok: true,
        message: "Listo. Ya estás en la lista: novedades y reposiciones antes que nadie.",
      },
    };
  }

  if (path === "/api/contact") {
    const name = typeof payload.name === "string" ? payload.name.trim() : "";
    const message = typeof payload.message === "string" ? payload.message.trim() : "";
    const topic = typeof payload.topic === "string" ? payload.topic : "";
    if (name.length < 2 || typeof payload.email !== "string" || !EMAIL.test(payload.email) || message.length < 10 || !TOPICS.includes(topic)) {
      return fail("Revisá los campos.");
    }
    return {
      ok: true,
      status: 200,
      data: {
        ok: true,
        message: "Recibimos tu mensaje. Te respondemos dentro de las próximas 24 h hábiles.",
      },
    };
  }

  if (path === "/api/checkout") {
    const id = typeof payload.id === "string" ? payload.id : "";
    const items = Array.isArray(payload.items) ? payload.items : [];
    const payment = typeof payload.payment === "string" ? payload.payment : "";
    if (id.length < 4 || typeof payload.email !== "string" || !EMAIL.test(payload.email) || items.length === 0 || !PAYMENTS.includes(payment)) {
      return fail("Revisá los datos del pedido.");
    }
    return {
      ok: true,
      status: 201,
      data: {
        ok: true,
        orderId: id,
        status: payment === "transferencia" ? "pendiente" : "pagado",
        message:
          payment === "transferencia"
            ? "Pedido reservado. Te enviamos los datos bancarios por email."
            : "Pago aprobado. Te enviamos la confirmación por email.",
        redirectUrl: null,
      },
    };
  }

  return fail("Este endpoint no está disponible en la demo estática.", 404);
}

export async function postApi<T>(path: string, body: unknown): Promise<ApiResult<T>> {
  if (STATIC_DEMO) return mockPost(path, body) as Promise<ApiResult<T>>;

  const response = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as T;
  return { ok: response.ok, status: response.status, data };
}
