import { NextResponse } from "next/server";
import { z } from "zod";
import { getShippingOptions, isValidPostalCode } from "@/lib/shipping";

const schema = z.object({
  postalCode: z.string().min(3).max(10),
  subtotal: z.number().int().nonnegative(),
});

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Payload inválido." }, { status: 400 });
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Datos inválidos." }, { status: 422 });
  }

  if (!isValidPostalCode(parsed.data.postalCode)) {
    return NextResponse.json({ ok: false, message: "Código postal inválido." }, { status: 422 });
  }

  return NextResponse.json({
    ok: true,
    options: getShippingOptions(parsed.data.postalCode, parsed.data.subtotal),
  });
}
