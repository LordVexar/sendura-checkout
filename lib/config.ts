// =============================================================
// Configuración central del proyecto.
// Solo variables públicas pueden ser leídas en el cliente.
// Las privadas (token Sendura, secrets Shopify, WhatsApp) solo
// existen en el servidor (route handlers o server actions).
// =============================================================

// --------- Public (cliente + servidor) ---------
export const IS_DEMO =
  process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const SHOPIFY_APP_INSTALL_URL =
  process.env.NEXT_PUBLIC_SHOPIFY_APP_INSTALL_URL ?? "";

// Modo de instalación Shopify. Disponible en cliente para decidir el flujo
// del botón "Conectar Shopify" sin exponer secretos.
export const SHOPIFY_INSTALL_MODE = (
  process.env.NEXT_PUBLIC_SHOPIFY_INSTALL_MODE ||
  process.env.SHOPIFY_INSTALL_MODE ||
  "external_url"
).trim() as "external_url" | "oauth";

// --------- Server-only ---------
// Estos valores SOLO se leen en el servidor. No exportes nada
// que no sea NEXT_PUBLIC_* al bundle cliente.
export const SERVER_ENV = {
  // Sendura API
  senduraApiUrl:
    process.env.SENDURA_API_URL ?? "https://sendura.edgasanc.com",
  senduraApiToken: process.env.SENDURA_API_TOKEN ?? "",
  senduraAuthMode: (process.env.SENDURA_AUTH_MODE ?? "bearer") as
    | "bearer"
    | "shop-token",

  // Shopify
  shopifyInstallMode: SHOPIFY_INSTALL_MODE,
  shopifyClientId: process.env.SHOPIFY_CLIENT_ID ?? "",
  shopifyClientSecret: process.env.SHOPIFY_CLIENT_SECRET ?? "",
  shopifyAppUrl: process.env.SHOPIFY_APP_URL ?? "",
  shopifyRedirectUri: process.env.SHOPIFY_REDIRECT_URI ?? "",
  shopifyScopes:
    process.env.SHOPIFY_SCOPES ??
    "read_products,write_orders,read_orders,read_customers",
  shopifyWebhookSecret: process.env.SHOPIFY_WEBHOOK_SECRET ?? "",
  shopifyBillingTestMode:
    (process.env.SHOPIFY_BILLING_TEST_MODE ?? "true") === "true",

  // WhatsApp
  whatsappAccessToken: process.env.WHATSAPP_ACCESS_TOKEN ?? "",
  whatsappPhoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID ?? "",
  whatsappBusinessAccountId:
    process.env.WHATSAPP_BUSINESS_ACCOUNT_ID ?? "",
  whatsappVerifyToken: process.env.WHATSAPP_VERIFY_TOKEN ?? "",

  // DB
  databaseUrl: process.env.DATABASE_URL ?? "",
};

export function isSenduraConfigured() {
  return Boolean(SERVER_ENV.senduraApiToken && SERVER_ENV.senduraApiUrl);
}

export function isShopifyConfigured() {
  return Boolean(
    SERVER_ENV.shopifyClientId &&
      SERVER_ENV.shopifyClientSecret &&
      SERVER_ENV.shopifyAppUrl,
  );
}

export function isWhatsappConfigured() {
  return Boolean(
    SERVER_ENV.whatsappAccessToken && SERVER_ENV.whatsappPhoneNumberId,
  );
}
