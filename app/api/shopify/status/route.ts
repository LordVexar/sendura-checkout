import { NextRequest, NextResponse } from "next/server";
import {
  SHOPIFY_INSTALL_MODE,
  isShopifyConfigured,
} from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Devuelve el estado actual de la conexión Shopify para la tienda.
 * TODO: tu compañero consulta la DB con el storeId del usuario autenticado
 * y devuelve el estado real (shopDomain, accessToken existente, etc).
 */
export async function GET(_req: NextRequest) {
  return NextResponse.json({
    ok: true,
    installMode: SHOPIFY_INSTALL_MODE,
    configured: isShopifyConfigured(),
    // Placeholder hasta cablear con DB
    connection: {
      shopDomain: null,
      appInstalled: false,
      appEmbed: false,
      webhooks: false,
      smartButton: false,
    },
  });
}
