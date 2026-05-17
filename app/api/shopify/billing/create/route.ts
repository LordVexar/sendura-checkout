import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Crea una App Subscription en Shopify Billing.
 * TODO: tu compañero implementa la llamada GraphQL Admin API:
 *   mutation appSubscriptionCreate(...)
 * y devuelve `confirmationUrl` que redirige al cliente para aprobar.
 *
 * Query params soportados:
 *   ?plan=starter|growth|pro
 */
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const plan = url.searchParams.get("plan") ?? "";

  // Mientras no exista la implementación real, redirigimos al dashboard con un
  // flag para que la UI muestre el estado "Pago pendiente en Shopify".
  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL ?? url.origin}/dashboard/shopify?billing=pending&plan=${encodeURIComponent(plan)}`,
  );
}
