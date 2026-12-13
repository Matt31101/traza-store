import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Ingresá tu nombre.").max(80),
  email: z.string().email("Ingresá un email válido."),
  phone: z.string().max(30).optional(),
  topic: z.enum(["pedido", "talle", "cambio", "mayorista", "otro"], { error: "Elegí un motivo." }),
  message: z.string().min(10, "Contanos un poco más.").max(2000),
});

/**
 * Contacto simulado. En producción envía un email con Resend
 * (o crea un ticket) y responde automáticamente al cliente.
 */
export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Payload inválido." }, { status: 400 });
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Revisá los campos.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Recibimos tu mensaje. Te respondemos dentro de las próximas 24 h hábiles.",
  });
}
