import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  email: z.string().email("Ingresá un email válido."),
});

/**
 * Newsletter simulada. En producción inserta en `newsletter_subscribers`
 * de Supabase (con RLS de solo inserción) y sincroniza con Resend Audiences.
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
    return NextResponse.json({ ok: false, message: "Ingresá un email válido." }, { status: 422 });
  }

  return NextResponse.json({
    ok: true,
    message: "Listo. Ya estás en la lista: novedades y reposiciones antes que nadie.",
  });
}
