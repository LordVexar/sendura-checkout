"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  FileText,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Package,
  CheckCircle2,
  CircleDot,
  Search,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { RouteBadge, StatusBadge } from "@/components/ui/status-badge";
import { useToast } from "@/components/ui/toast";
import { useAppData } from "@/lib/app-data";
import { formatCOP, cn } from "@/lib/utils";

export default function PedidoDetail() {
  const toast = useToast();
  const params = useParams<{ id: string }>();
  const data = useAppData();
  const order = data.orders.find((o) => o.id === params.id);
  const [sending, setSending] = React.useState(false);

  async function sendGuide() {
    if (!order?.guideNumber) {
      toast.error("Este pedido aún no tiene número de guía");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/whatsapp/send-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: "+57 300 000 0000",
          customerName: order.customer,
          guiaNumber: order.guideNumber,
        }),
      });
      const body = await res.json();
      if (body.ok) {
        toast.success(
          "Guía enviada por WhatsApp",
          body.demo ? "Simulado (sin token WhatsApp)" : `id: ${body.messageId}`,
        );
      } else {
        toast.error("No se pudo enviar", body.message);
      }
    } catch {
      toast.error("Error de red");
    } finally {
      setSending(false);
    }
  }

  if (!order) {
    return (
      <div>
        <Link
          href="/dashboard/pedidos"
          className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-sendura-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a pedidos
        </Link>
        <div className="mt-6">
          <EmptyState
            icon={<Search className="h-5 w-5" />}
            title="Pedido no encontrado"
            description="Verifica el número o vuelve al listado de pedidos."
            action={
              <Link href="/dashboard/pedidos">
                <Button variant="primary">Ver listado</Button>
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const items = [
    { name: "Producto principal", qty: 1, price: order.total - 12000 },
  ];

  const timeline = [
    { label: "Checkout iniciado", date: order.createdAt, done: true },
    { label: "Ciudad seleccionada", date: order.createdAt, done: true },
    {
      label: "Ruta decidida",
      date: order.createdAt,
      done: true,
      meta:
        order.route === "sendura-local"
          ? "Sendura Local"
          : "Shopify Nacional",
    },
    {
      label: "Pedido creado en Sendura",
      date: order.createdAt,
      done: order.route === "sendura-local",
    },
    {
      label: "Guía generada",
      date: order.createdAt,
      done: !!order.guideNumber,
      meta: order.guideNumber,
    },
    {
      label: "WhatsApp enviado",
      date: order.createdAt,
      done: !!order.guideNumber,
    },
  ];

  return (
    <div>
      <Link
        href="/dashboard/pedidos"
        className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-sendura-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver a pedidos
      </Link>
      <PageHeader
        title={`Pedido ${order.number}`}
        description={`Creado ${order.createdAt} por ${order.customer}`}
        badge={<RouteBadge route={order.route} />}
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => toast.success("PDF descargado")}
            >
              <FileText className="h-4 w-4" />
              Ver PDF
            </Button>
            <Button variant="success" onClick={sendGuide} loading={sending}>
              <MessageCircle className="h-4 w-4" />
              Enviar guía por WhatsApp
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            <Card>
              <div className="border-b border-slate-100 p-5">
                <h3 className="text-sm font-semibold text-sendura-ink">
                  Datos del cliente
                </h3>
              </div>
              <div className="space-y-3 p-5 text-sm">
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sendura-blue to-sendura-cyan text-white">
                    <span className="text-xs font-bold">
                      {order.customer
                        .split(" ")
                        .map((p) => p[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  </span>
                  <div>
                    <div className="font-semibold text-sendura-ink">
                      {order.customer}
                    </div>
                    <div className="text-xs text-slate-500">
                      Cliente registrado
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5 text-slate-600">
                  <p className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-slate-400" />
                    cliente@email.com
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-slate-400" />
                    +57 300 000 0000
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="border-b border-slate-100 p-5">
                <h3 className="text-sm font-semibold text-sendura-ink">
                  Dirección de entrega
                </h3>
              </div>
              <div className="space-y-3 p-5 text-sm text-slate-600">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-slate-400" />
                  Dirección registrada en el checkout
                </p>
                <p className="ml-6 font-medium text-sendura-ink">
                  {order.city} · {order.department}
                </p>
                <p className="ml-6 text-xs text-slate-500">Colombia</p>
              </div>
            </Card>
          </motion.div>

          <Card>
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-sendura-ink">
                Productos
              </h3>
              <Badge tone="neutral">{items.length} ítems</Badge>
            </div>
            <ul className="divide-y divide-slate-100">
              {items.map((it, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
                      <Package className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-sendura-ink">
                        {it.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        Cantidad: {it.qty}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-sendura-ink">
                    {formatCOP(it.price)}
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-1.5 border-t border-slate-100 p-5 text-sm">
              <div className="flex items-center justify-between text-slate-500">
                <span>Subtotal</span>
                <span>{formatCOP(order.total - 12000)}</span>
              </div>
              <div className="flex items-center justify-between text-slate-500">
                <span>Envío local</span>
                <span>{formatCOP(12000)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-base font-bold text-sendura-ink">
                <span>Total</span>
                <span>{formatCOP(order.total)}</span>
              </div>
            </div>
          </Card>

          <Card>
            <div className="border-b border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-sendura-ink">
                Timeline del pedido
              </h3>
            </div>
            <ol className="relative space-y-5 p-5">
              <div className="absolute left-[26px] top-7 bottom-7 w-px bg-slate-100" />
              {timeline.map((t, i) => (
                <li key={i} className="relative flex items-start gap-4">
                  <span
                    className={cn(
                      "relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2",
                      t.done
                        ? "border-emerald-500 bg-emerald-50 text-emerald-600"
                        : "border-slate-200 bg-white text-slate-400",
                    )}
                  >
                    {t.done ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <CircleDot className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-sendura-ink">
                      {t.label}
                    </div>
                    <div className="text-xs text-slate-500">{t.date}</div>
                    {t.meta && (
                      <Badge tone="neutral" className="mt-1.5">
                        {t.meta}
                      </Badge>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <Card>
            <div className="border-b border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-sendura-ink">
                Estado del pedido
              </h3>
            </div>
            <div className="space-y-3 p-5 text-sm">
              <Row label="Ruta">
                <RouteBadge route={order.route} />
              </Row>
              <Row label="Pago">
                <StatusBadge status={order.paymentStatus} />
              </Row>
              <Row label="Logística">
                <StatusBadge status={order.logisticStatus} />
              </Row>
              <Row label="Canal">
                <Badge tone="neutral">{order.channel}</Badge>
              </Row>
              <Row label="ID Sendura">
                <span className="font-mono text-xs text-sendura-ink">
                  SND-{order.id}
                </span>
              </Row>
              {order.guideNumber && (
                <Row label="Guía">
                  <span className="font-mono text-xs text-sendura-ink">
                    {order.guideNumber}
                  </span>
                </Row>
              )}
            </div>
          </Card>

          {order.guideNumber && (
            <Card>
              <div className="border-b border-slate-100 p-5">
                <h3 className="text-sm font-semibold text-sendura-ink">
                  Guía de envío (PDF)
                </h3>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-sendura-ink">
                      guia_{order.id}.pdf
                    </div>
                    <div className="text-xs text-slate-500">128 KB</div>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => toast.success("PDF descargado")}
                  >
                    Ver PDF
                  </Button>
                  <Button
                    variant="success"
                    size="sm"
                    className="flex-1"
                    onClick={sendGuide}
                    loading={sending}
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </aside>
      </div>
    </div>
  );
}

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs uppercase tracking-wide text-slate-500">
        {label}
      </span>
      {children}
    </div>
  );
}
