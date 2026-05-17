import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Callback OAuth de Shopify.
 * TODO: lo conecta tu compañero cuando su app esté lista.
 *
 * Pasos esperados:
 *  1. Validar HMAC con SHOPIFY_WEBHOOK_SECRET.
 *  2. Intercambiar `code` por access_token con POST /admin/oauth/access_token.
 *  3. Guardar access_token cifrado + shop en DB.
 *  4. Suscribir webhooks (app/uninstalled, orders/create, etc).
 *  5. Redirigir a /dashboard/shopify con éxito.
 */
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const shop = url.searchParams.get("shop");
  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL ?? url.origin}/dashboard/shopify?installed=${encodeURIComponent(
      shop ?? "",
    )}`,
  );
}
