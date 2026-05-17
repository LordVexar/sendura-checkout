// =============================================================
// Scaffold de integración Shopify. La app real OAuth la crea
// el partner / compañero; aquí dejamos las utilidades para que
// el dashboard pueda redirigir al install URL y consumir el
// estado de la conexión.
// =============================================================

import { SERVER_ENV, SHOPIFY_APP_INSTALL_URL, isShopifyConfigured } from "./config";

export interface ShopifyConnectionState {
  connected: boolean;
  shopDomain?: string;
  appInstalled: boolean;
  appEmbed: boolean;
  webhooks: boolean;
  smartButton: boolean;
}

/**
 * Construye la URL de instalación OAuth de Shopify. Si tienes una URL
 * fija (NEXT_PUBLIC_SHOPIFY_APP_INSTALL_URL) la devolvemos directo, si
 * no, armamos /admin/oauth/authorize sobre el shop domain dado.
 */
export function buildShopifyInstallUrl(shopDomain?: string): string | null {
  if (SHOPIFY_APP_INSTALL_URL) return SHOPIFY_APP_INSTALL_URL;
  if (!shopDomain || !SERVER_ENV.shopifyClientId) return null;

  const url = new URL(`https://${shopDomain}/admin/oauth/authorize`);
  url.searchParams.set("client_id", SERVER_ENV.shopifyClientId);
  url.searchParams.set("scope", SERVER_ENV.shopifyScopes);
  url.searchParams.set("redirect_uri", SERVER_ENV.shopifyRedirectUri);
  url.searchParams.set("state", Math.random().toString(36).slice(2));
  return url.toString();
}

export function buildShopifyAdminUrl(shopDomain: string): string {
  // Acepta tanto "tienda" como "tienda.myshopify.com"
  const cleaned = shopDomain
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "");
  const domain = cleaned.endsWith(".myshopify.com")
    ? cleaned
    : `${cleaned}.myshopify.com`;
  return `https://${domain}/admin`;
}

export const WEBHOOK_TOPICS = [
  "checkouts/create",
  "checkouts/update",
  "orders/create",
  "orders/updated",
  "orders/cancelled",
  "fulfillments/create",
];

export function shopifyEnvStatus() {
  return {
    configured: isShopifyConfigured(),
    hasClientId: Boolean(SERVER_ENV.shopifyClientId),
    hasClientSecret: Boolean(SERVER_ENV.shopifyClientSecret),
    hasAppUrl: Boolean(SERVER_ENV.shopifyAppUrl),
    hasRedirectUri: Boolean(SERVER_ENV.shopifyRedirectUri),
    hasWebhookSecret: Boolean(SERVER_ENV.shopifyWebhookSecret),
  };
}
