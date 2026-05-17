// =============================================================
// Modelo de suscripción y control de features.
// Shopify Billing es la fuente real de la verdad en producción.
// Aquí mantenemos el estado en cliente para gobernar la UX.
// =============================================================

export type SubscriptionStatus =
  | "none"
  | "selected"
  | "pending_shopify_connection"
  | "pending_payment_approval"
  | "active"
  | "trialing"
  | "past_due"
  | "canceled";

export type Feature =
  | "coverage"
  | "city-router"
  | "manual-checkout"
  | "shopify-button"
  | "whatsapp-send"
  | "create-order";

export interface Subscription {
  planId: "starter" | "growth" | "pro" | "enterprise" | null;
  status: SubscriptionStatus;
  provider: "shopify-billing" | "manual" | null;
  trialEndsAt?: string;
  currentPeriodEndsAt?: string;
}

export const EMPTY_SUBSCRIPTION: Subscription = {
  planId: null,
  status: "none",
  provider: null,
};

const ACTIVE_STATUSES: SubscriptionStatus[] = ["active", "trialing"];

/** ¿La suscripción permite operar features de producción? */
export function isSubscriptionActive(sub: Subscription) {
  return ACTIVE_STATUSES.includes(sub.status);
}

/** Decide si una feature está habilitada según la suscripción. */
export function canUseFeature(
  feature: Feature,
  sub: Subscription,
): { allowed: boolean; reason?: string } {
  // Cobertura siempre se puede configurar (no procesa pedidos).
  if (feature === "coverage") return { allowed: true };

  if (!isSubscriptionActive(sub)) {
    return {
      allowed: false,
      reason:
        sub.status === "pending_payment_approval"
          ? "Aprueba el cobro en Shopify Billing para activar esta función."
          : sub.status === "pending_shopify_connection"
            ? "Conecta tu tienda Shopify para activar esta función."
            : sub.status === "past_due"
              ? "Tu suscripción tiene un pago pendiente. Actualízala en Shopify."
              : sub.status === "canceled"
                ? "Tu suscripción fue cancelada. Elige un plan para reactivarla."
                : "Activa tu plan para empezar a procesar pedidos.",
    };
  }

  return { allowed: true };
}

export function statusLabel(s: SubscriptionStatus): string {
  switch (s) {
    case "none":
      return "Sin plan";
    case "selected":
      return "Plan seleccionado";
    case "pending_shopify_connection":
      return "Conexión Shopify pendiente";
    case "pending_payment_approval":
      return "Pago pendiente en Shopify";
    case "active":
      return "Activa";
    case "trialing":
      return "En trial";
    case "past_due":
      return "Pago vencido";
    case "canceled":
      return "Cancelada";
  }
}

export function statusTone(s: SubscriptionStatus) {
  switch (s) {
    case "active":
    case "trialing":
      return "green" as const;
    case "pending_payment_approval":
    case "pending_shopify_connection":
    case "selected":
      return "amber" as const;
    case "past_due":
    case "canceled":
      return "red" as const;
    default:
      return "neutral" as const;
  }
}
