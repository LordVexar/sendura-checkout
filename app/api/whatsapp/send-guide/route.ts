import { NextRequest, NextResponse } from "next/server";
import { sendGuideToCustomer } from "@/lib/whatsapp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface Body {
  to: string;
  customerName: string;
  guiaNumber: string;
  pdfUrl?: string;
}

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json(
      { ok: false, message: "JSON inválido" },
      { status: 400 },
    );
  }

  if (!body.to || !body.customerName || !body.guiaNumber) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Faltan datos: se requieren to (teléfono), customerName y guiaNumber.",
      },
      { status: 400 },
    );
  }

  const result = await sendGuideToCustomer(body);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, code: result.code, message: result.message },
      { status: result.httpStatus || 500 },
    );
  }
  return NextResponse.json({
    ok: true,
    messageId: result.messageId,
    demo: "demo" in result ? result.demo : false,
    pdfWasSent: Boolean(body.pdfUrl),
  });
}
