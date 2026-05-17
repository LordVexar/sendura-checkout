import { NextRequest, NextResponse } from "next/server";
import { SHOPIFY_APP_INSTALL_URL } from "@/lib/config";
import { buildShopifyInstallUrl } from "@/lib/shopify";
import { SERVER_ENV } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Inicia el flujo de instalación de la app Shopify.
 *
 * Modo "external_url": redirige al listing del App Store o al install URL
 * configurado por tu compañero (NEXT_PUBLIC_SHOPIFY_APP_INSTALL_URL).
 *
 * Modo "oauth": construye y redirige al endpoint OAuth de la tienda usando
 * SHOPIFY_CLIENT_ID + SHOPIFY_SCOPES + SHOPIFY_REDIRECT_URI.
 *
 * Query params soportados:
 *   ?shop=mitienda.myshopify.com
 *   ?plan=starter|growth|pro
 */
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const shop = url.searchParams.get("shop") ?? "";
  const plan = url.searchParams.get("plan") ?? "";

  if (!shop) {
    return NextResponse.json(
      { ok: false, message: "Falta query param: shop" },
      { status: 400 },
    );
  }

  if (SERVER_ENV.shopifyInstallMode === "external_url") {
    if (!SHOPIFY_APP_INSTALL_URL) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "NEXT_PUBLIC_SHOPIFY_APP_INSTALL_URL no está configurado.",
        },
        { status: 500 },
      );
    }
    const target = new URL(SHOPIFY_APP_INSTALL_URL);
    target.searchParams.set("shop", shop);
    if (plan) target.searchParams.set("plan", plan);
    target.searchParams.set(
      "returnUrl",
      `${process.env.NEXT_PUBLIC_APP_URL ?? url.origin}/dashboard/shopify`,
    );
    return NextResponse.redirect(target.toString());
  }

  // Modo OAuth
  const oauth = buildShopifyInstallUrl(shop);
  if (!oauth) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Faltan SHOPIFY_CLIENT_ID / SHOPIFY_REDIRECT_URI para iniciar OAuth.",
      },
      { status: 500 },
    );
  }
  return NextResponse.redirect(oauth);
}
