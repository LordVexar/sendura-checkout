import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Callback que recibe Shopify cuando el merchant aprueba el cobro.
 * TODO: tu compañero:
 *  1. Lee `charge_id` y valida.
 *  2. Consulta AppSubscription para confirmar status === ACTIVE.
 *  3. Actualiza la fila subscription en DB con status=active|trialing,
 *     planId, currentPeriodEndsAt, trialEndsAt.
 *  4. Redirige al dashboard.
 */
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL ?? url.origin}/dashboard/shopify?billing=approved`,
  );
}
