import { NextResponse } from "next/server";
import { z } from "zod";

const checkoutSchema = z.object({
  id: z.string().min(4, "Número de pedido inválido.").max(24, "Número de pedido inválido."),
  email: z.string().email("Ingresá un email válido."),
  firstName: z.string().min(2, "Ingresá tu nombre.").max(60),
  lastName: z.string().min(2, "Ingresá tu apellido.").max(60),
  payment: z.enum(["transferencia", "mercadopago", "gocuotas"], { error: "Elegí un medio de pago." }),
  total: z.number().int("Total inválido.").nonnegative("Total inválido."),
  items: z
    .array(
      z.object({
        variantId: z.string().min(1, "Producto inválido."),
        qty: z.number().int().min(1, "Cantidad inválida.").max(20, "Máximo 20 por producto."),
        size: z.string().min(1, "Elegí un talle.").max(8),
      }),
    )
    .min(1, "El carrito está vacío.")
    .max(30, "Demasiados productos en el pedido."),
});

/**
 * Checkout simulado.
 *
 * En producción este endpoint:
 * 1. Valida el stock real contra Supabase.
 * 2. Crea la preferencia de pago en Mercado Pago (o GOcuotas) y devuelve el init_point.
 * 3. Persiste el pedido con estado `pendiente` hasta recibir el webhook.
 * 4. Envía el email de confirmación con Resend.
 *
 * Mientras no haya credenciales, aprueba el pedido en el momento y deja el
 * pedido guardado en el navegador para que el flujo sea navegable.
 */
export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Payload inválido." }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Revisá los datos del pedido.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const data = parsed.data;
  const simulated = {
    ok: true,
    orderId: data.id,
    status: data.payment === "transferencia" ? "pendiente" : "pagado",
    message:
      data.payment === "transferencia"
        ? "Pedido reservado. Te enviamos los datos bancarios por email."
        : "Pago aprobado. Te enviamos la confirmación por email.",
    // En producción: init_point de Mercado Pago.
    redirectUrl: null,
  };

  return NextResponse.json(simulated, { status: 201 });
}
