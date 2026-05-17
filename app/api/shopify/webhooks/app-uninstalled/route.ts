import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { SERVER_ENV } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Webhook app/uninstalled de Shopify.
 *
 * TODO (lo cablea tu compañero con la DB):
 *  - Marcar la tienda como `uninstalled`
 *  - Cancelar suscripción (status = canceled)
 *  - Limpiar tokens cifrados
 */
export async function POST(req: NextRequest) {
  const raw = await req.text();
  const hmacHeader = req.headers.get("x-shopify-hmac-sha256") ?? "";

  if (!SERVER_ENV.shopifyWebhookSecret) {
    return NextResponse.json(
      {
        ok: false,
        message: "SHOPIFY_WEBHOOK_SECRET no configurado.",
      },
      { status: 503 },
    );
  }

  const digest = crypto
    .createHmac("sha256", SERVER_ENV.shopifyWebhookSecret)
    .update(raw, "utf8")
    .digest("base64");

  const valid =
    digest.length === hmacHeader.length &&
    crypto.timingSafeEqual(
      Buffer.from(digest),
      Buffer.from(hmacHeader || digest),
    );

  if (!valid) {
    return NextResponse.json(
      { ok: false, message: "HMAC inválido" },
      { status: 401 },
    );
  }

  // TODO: persistir en DB
  return NextResponse.json({ ok: true });
}
