import { NextRequest, NextResponse } from "next/server";
import {
  createSenduraOrder,
  buildIdempotencyKey,
  extractGuidePdfRef,
  type SenduraOrderPayload,
} from "@/lib/sendura-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface InboundOrder {
  payload: SenduraOrderPayload;
  meta?: {
    storeId?: string;
    checkoutSessionId?: string;
    cartToken?: string;
  };
}

export async function POST(req: NextRequest) {
  let body: InboundOrder;
  try {
    body = (await req.json()) as InboundOrder;
  } catch {
    return NextResponse.json(
      { ok: false, code: "bad_request", message: "JSON inválido" },
      { status: 400 },
    );
  }

  const payload = body.payload;
  if (!payload?.customer_name || !payload?.shipping_address_1) {
    return NextResponse.json(
      {
        ok: false,
        code: "validation_failed",
        message: "Faltan datos obligatorios del cliente o dirección.",
      },
      { status: 400 },
    );
  }
  if (
    !payload.items ||
    !Array.isArray(payload.items) ||
    payload.items.length === 0
  ) {
    return NextResponse.json(
      {
        ok: false,
        code: "validation_failed",
        message: "El pedido no tiene productos.",
      },
      { status: 400 },
    );
  }
  for (const it of payload.items) {
    if (!it.sku) {
      return NextResponse.json(
        {
          ok: false,
          code: "sku_invalid",
          message:
            "Cada producto requiere SKU. El SKU debe existir y estar activo en Inventarios de Sendura.",
        },
        { status: 422 },
      );
    }
  }

  // Idempotencia: lo dejamos calculado para logs/auditoría. Una BD
  // real lo usaría como UNIQUE key sobre la tabla sendura_orders.
  const idempotencyKey = buildIdempotencyKey({
    storeId: body.meta?.storeId,
    checkoutSessionId: body.meta?.checkoutSessionId,
    cartToken: body.meta?.cartToken,
    customerPhone: payload.customer_phone,
    totalPrice: payload.total_price,
  });

  const result = await createSenduraOrder(payload);

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        idempotencyKey,
        httpStatus: result.httpStatus,
        code: result.code,
        message: result.message,
      },
      { status: result.httpStatus || 500 },
    );
  }

  const pdf = extractGuidePdfRef(result);
  return NextResponse.json(
    {
      ok: true,
      idempotencyKey,
      order_id: result.data.order_id,
      order_number: result.data.order_number,
      guia_number: result.data.guia_number,
      guide_pdf_url: pdf.url ?? null,
      guide_pdf_base64: pdf.base64 ?? null,
      guide_pdf_status: pdf.url || pdf.base64 ? "available" : "pending",
    },
    { status: 201 },
  );
}
