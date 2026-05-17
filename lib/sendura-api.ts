// =============================================================
// Cliente Sendura API.
// USO EXCLUSIVO SERVER-SIDE. No importar desde componentes
// cliente — usa los route handlers en /app/api/sendura/* desde
// el cliente.
//
// Documentación:
//   POST {SENDURA_API_URL}/api/v1/orders
//   Auth: Bearer ${SENDURA_API_TOKEN}  (default)
//   o     X-Shop-Token: ${SENDURA_API_TOKEN}  (modo shop-token)
// =============================================================

import "server-only";
import { SERVER_ENV, IS_DEMO } from "./config";

// ---------- Tipos ----------

export interface SenduraOrderItem {
  /** Debe existir y estar activo en Inventarios de Sendura */
  sku: string;
  name: string;
  quantity: number;
  price?: number;
}

export interface SenduraOrderPayload {
  order_number?: string;
  shopify_id?: string;
  customer_name: string;
  customer_email?: string;
  customer_phone?: string;
  shipping_address_1: string;
  shipping_address_2?: string;
  shipping_city: string;
  shipping_province: string;
  shipping_country: string;
  notes?: string;
  total_price?: number;
  /** "pending" para contraentrega; "paid" si el pago ya está aprobado */
  financial_status?: "pending" | "paid";
  items: SenduraOrderItem[];
}

export interface SenduraOrderSuccess {
  ok: true;
  httpStatus: number;
  data: {
    status: "success";
    message: string;
    order_id: number;
    order_number: string;
    guia_number: string;
    /** Algunas instalaciones pueden devolver el PDF directamente */
    guide_pdf_url?: string;
    guia_pdf_url?: string;
    pdf_url?: string;
    guide_url?: string;
    pdf_base64?: string;
    guide_pdf_base64?: string;
  };
}

export type SenduraErrorCode =
  | "unauthorized"
  | "out_of_coverage"
  | "sku_invalid"
  | "validation_failed"
  | "server_error"
  | "network_error"
  | "not_configured"
  | "unknown";

export interface SenduraOrderError {
  ok: false;
  httpStatus: number;
  code: SenduraErrorCode;
  message: string;
  raw?: unknown;
}

export type SenduraOrderResult = SenduraOrderSuccess | SenduraOrderError;

// ---------- Helpers ----------

function buildHeaders(): Record<string, string> {
  const base: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  const token = SERVER_ENV.senduraApiToken;
  if (!token) return base;
  if (SERVER_ENV.senduraAuthMode === "shop-token") {
    base["X-Shop-Token"] = token;
  } else {
    base["Authorization"] = `Bearer ${token}`;
  }
  return base;
}

/**
 * Genera una idempotency key local. Sendura no expone (aún) un header
 * de idempotencia, así que esto vive en nuestra app para anti-duplicados.
 */
export function buildIdempotencyKey(input: {
  storeId?: string;
  checkoutSessionId?: string;
  cartToken?: string;
  customerPhone?: string;
  totalPrice?: number;
}) {
  return [
    input.storeId ?? "store",
    input.checkoutSessionId ?? "session",
    input.cartToken ?? "cart",
    input.customerPhone ?? "phone",
    String(input.totalPrice ?? "0"),
  ].join("|");
}

function classifyError(
  httpStatus: number,
  body: any,
): { code: SenduraErrorCode; message: string } {
  const rawMsg =
    (typeof body === "object" && body?.message) ||
    (typeof body === "string" ? body : "") ||
    "Error desconocido en Sendura";

  if (httpStatus === 401) {
    return {
      code: "unauthorized",
      message: "Token de Sendura inválido o tienda inactiva.",
    };
  }
  if (httpStatus === 422) {
    const m = String(rawMsg).toLowerCase();
    if (m.includes("fuera de cobertura") || m.includes("cobertura")) {
      return {
        code: "out_of_coverage",
        message: rawMsg,
      };
    }
    if (m.includes("sku")) {
      return {
        code: "sku_invalid",
        message:
          "El SKU del producto no existe o no está activo en Inventarios de Sendura.",
      };
    }
    return { code: "validation_failed", message: rawMsg };
  }
  if (httpStatus >= 500) {
    return {
      code: "server_error",
      message:
        "Sendura no respondió correctamente. Guardamos el pedido para reintento.",
    };
  }
  return { code: "unknown", message: rawMsg };
}

// ---------- Demo / simulación ----------

function demoCreateOrder(
  payload: SenduraOrderPayload,
): SenduraOrderResult {
  // Reproduce el comportamiento de la API real para QA local sin token.
  const m = `${payload.shipping_province ?? ""} ${payload.shipping_city ?? ""}`.toLowerCase();
  if (m.includes("valle") || m.includes("cali") || m.includes("atlántico")) {
    return {
      ok: false,
      httpStatus: 422,
      code: "out_of_coverage",
      message: `Provincia "${payload.shipping_province}" fuera de cobertura`,
    };
  }
  const anyEmptySku = payload.items.some((it) => !it.sku);
  if (anyEmptySku) {
    return {
      ok: false,
      httpStatus: 422,
      code: "sku_invalid",
      message: "El SKU del producto no existe o no está activo en Inventarios de Sendura.",
    };
  }
  const orderId = Math.floor(90000 + Math.random() * 9999);
  const orderNumber =
    payload.order_number ?? `#ORD-${Math.floor(1000 + Math.random() * 8999)}`;
  const guia = String(
    830000000000 + Math.floor(Math.random() * 999999999),
  );
  return {
    ok: true,
    httpStatus: 201,
    data: {
      status: "success",
      message: "Order created successfully",
      order_id: orderId,
      order_number: orderNumber,
      guia_number: guia,
    },
  };
}

// ---------- API pública ----------

/**
 * Crea una orden en Sendura. Devuelve un resultado tipado con
 * `ok: true | false` para que el caller maneje cada caso.
 */
export async function createSenduraOrder(
  payload: SenduraOrderPayload,
  opts?: { signal?: AbortSignal },
): Promise<SenduraOrderResult> {
  if (IS_DEMO || !SERVER_ENV.senduraApiToken) {
    return demoCreateOrder(payload);
  }

  const url = `${SERVER_ENV.senduraApiUrl}/api/v1/orders`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: buildHeaders(),
      body: JSON.stringify(payload),
      signal: opts?.signal,
      cache: "no-store",
    });

    const text = await res.text();
    let body: any;
    try {
      body = text ? JSON.parse(text) : null;
    } catch {
      body = text;
    }

    if (res.ok) {
      // Algunas instalaciones devuelven 201 pero también 200 con éxito.
      if (
        body &&
        typeof body === "object" &&
        body.status === "success" &&
        body.order_id &&
        body.guia_number
      ) {
        return { ok: true, httpStatus: res.status, data: body };
      }
      return {
        ok: false,
        httpStatus: res.status,
        code: "unknown",
        message: "Respuesta inesperada de Sendura.",
        raw: body,
      };
    }

    const { code, message } = classifyError(res.status, body);
    return {
      ok: false,
      httpStatus: res.status,
      code,
      message,
      raw: body,
    };
  } catch (err: any) {
    return {
      ok: false,
      httpStatus: 0,
      code: "network_error",
      message:
        err?.name === "AbortError"
          ? "Solicitud cancelada."
          : "No fue posible conectar con Sendura. Revisa tu red.",
      raw: String(err?.message ?? err),
    };
  }
}

/**
 * Extrae cualquier URL de PDF / base64 que la respuesta exitosa
 * pueda traer en distintas variantes del nombre del campo.
 */
export function extractGuidePdfRef(success: SenduraOrderSuccess): {
  url?: string;
  base64?: string;
} {
  const d = success.data;
  const url =
    d.guide_pdf_url || d.guia_pdf_url || d.pdf_url || d.guide_url || undefined;
  const base64 = d.pdf_base64 || d.guide_pdf_base64 || undefined;
  return { url, base64 };
}

// ---------- Stubs (no expuestos aún por la API real) ----------

export async function getSenduraOrder(orderId: number | string) {
  return {
    ok: false as const,
    httpStatus: 501,
    code: "not_configured" as SenduraErrorCode,
    message:
      "getSenduraOrder() todavía no está disponible en la API pública de Sendura. Pendiente de definición.",
    orderId,
  };
}

export async function getSenduraGuidePdf(guiaNumber: string) {
  return {
    ok: false as const,
    httpStatus: 501,
    code: "not_configured" as SenduraErrorCode,
    message:
      "getSenduraGuidePdf() pendiente: confirma con Sendura el endpoint oficial.",
    guiaNumber,
  };
}

export async function cancelSenduraOrder(orderId: number | string) {
  return {
    ok: false as const,
    httpStatus: 501,
    code: "not_configured" as SenduraErrorCode,
    message:
      "cancelSenduraOrder() pendiente: confirma con Sendura si la cancelación es por API.",
    orderId,
  };
}

export async function syncSenduraStatus(orderId: number | string) {
  return {
    ok: false as const,
    httpStatus: 501,
    code: "not_configured" as SenduraErrorCode,
    message:
      "syncSenduraStatus() pendiente: definir polling vs webhook con Sendura.",
    orderId,
  };
}
