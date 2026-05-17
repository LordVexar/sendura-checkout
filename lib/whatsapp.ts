// =============================================================
// Cliente WhatsApp Business Cloud API.
// USO EXCLUSIVO SERVER-SIDE (route handlers).
// Doc: https://developers.facebook.com/docs/whatsapp/cloud-api
// =============================================================

import "server-only";
import { SERVER_ENV, IS_DEMO, isWhatsappConfigured } from "./config";

const WHATSAPP_API_VERSION = "v20.0";

export type WhatsappSendResult =
  | { ok: true; messageId: string; demo?: boolean }
  | { ok: false; code: string; message: string; httpStatus: number };

function baseUrl() {
  return `https://graph.facebook.com/${WHATSAPP_API_VERSION}/${SERVER_ENV.whatsappPhoneNumberId}/messages`;
}

function headers() {
  return {
    Authorization: `Bearer ${SERVER_ENV.whatsappAccessToken}`,
    "Content-Type": "application/json",
  };
}

function normalizePhone(raw: string) {
  // Quitar espacios, paréntesis, guiones y prefijos comunes.
  return raw.replace(/[^\d+]/g, "").replace(/^\+/, "");
}

export async function sendWhatsappText(
  to: string,
  text: string,
): Promise<WhatsappSendResult> {
  if (IS_DEMO || !isWhatsappConfigured()) {
    return {
      ok: true,
      messageId: `demo_${Date.now()}`,
      demo: true,
    };
  }
  try {
    const res = await fetch(baseUrl(), {
      method: "POST",
      headers: headers(),
      cache: "no-store",
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: normalizePhone(to),
        type: "text",
        text: { preview_url: false, body: text },
      }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        httpStatus: res.status,
        code: body?.error?.code ?? "unknown",
        message: body?.error?.message ?? "Error al enviar WhatsApp",
      };
    }
    return {
      ok: true,
      messageId: body?.messages?.[0]?.id ?? "",
    };
  } catch (e: any) {
    return {
      ok: false,
      httpStatus: 0,
      code: "network_error",
      message: e?.message ?? "Network error",
    };
  }
}

export async function sendWhatsappDocument(
  to: string,
  url: string,
  filename: string,
  caption?: string,
): Promise<WhatsappSendResult> {
  if (IS_DEMO || !isWhatsappConfigured()) {
    return { ok: true, messageId: `demo_${Date.now()}`, demo: true };
  }
  try {
    const res = await fetch(baseUrl(), {
      method: "POST",
      headers: headers(),
      cache: "no-store",
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: normalizePhone(to),
        type: "document",
        document: { link: url, filename, caption },
      }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        httpStatus: res.status,
        code: body?.error?.code ?? "unknown",
        message: body?.error?.message ?? "Error al enviar documento",
      };
    }
    return {
      ok: true,
      messageId: body?.messages?.[0]?.id ?? "",
    };
  } catch (e: any) {
    return {
      ok: false,
      httpStatus: 0,
      code: "network_error",
      message: e?.message ?? "Network error",
    };
  }
}

/**
 * Envía la guía al cliente: si hay PDF URL, envía documento. Si solo
 * hay guia_number, envía un mensaje de texto con el número.
 */
export async function sendGuideToCustomer(input: {
  to: string;
  customerName: string;
  guiaNumber: string;
  pdfUrl?: string;
}): Promise<WhatsappSendResult> {
  const greeting = `Hola ${input.customerName.split(" ")[0]}. Tu pedido fue creado correctamente en Sendura. Tu número de guía es ${input.guiaNumber}.`;
  if (input.pdfUrl) {
    return sendWhatsappDocument(
      input.to,
      input.pdfUrl,
      `guia-${input.guiaNumber}.pdf`,
      `${greeting} Te enviamos adjunta tu guía de envío.`,
    );
  }
  return sendWhatsappText(input.to, greeting);
}
