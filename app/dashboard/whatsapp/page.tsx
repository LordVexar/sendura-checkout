"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Phone,
  FileText,
  AlertTriangle,
  PlayCircle,
  CheckCircle2,
  Link2,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/dashboard/stat-card";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/ui/toast";
import {
  SubscriptionBanner,
  useFeatureAllowed,
} from "@/components/billing/feature-gate";
import { useUserStore } from "@/lib/user-store";
import { useAppData } from "@/lib/app-data";

const DEMO_TEMPLATES = [
  { name: "Confirmación de pedido", uses: 1284, status: "active" as const },
  { name: "Guía PDF lista", uses: 982, status: "active" as const },
  { name: "En ruta", uses: 615, status: "active" as const },
  { name: "Entregado", uses: 540, status: "active" as const },
  { name: "Devolución", uses: 22, status: "active" as const },
  {
    name: "Promo carrito abandonado",
    uses: 64,
    status: "draft" as const,
  },
];

const NEW_TEMPLATES = [
  { name: "Confirmación de pedido", uses: 0, status: "active" as const },
  { name: "Guía PDF lista", uses: 0, status: "active" as const },
  { name: "En ruta", uses: 0, status: "active" as const },
  { name: "Entregado", uses: 0, status: "active" as const },
];

export default function WhatsAppPage() {
  const toast = useToast();
  const data = useAppData();
  const access = useFeatureAllowed("whatsapp-send");
  const connectWhatsapp = useUserStore((s) => s.connectWhatsapp);
  const [testing, setTesting] = React.useState(false);

  async function testSend() {
    if (!access.allowed) {
      toast.error("Activa tu plan", access.reason);
      return;
    }
    setTesting(true);
    try {
      const res = await fetch("/api/whatsapp/send-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: data.whatsapp.phone || "+57 300 000 0000",
          customerName: data.user?.name || "Cliente",
          guiaNumber: "830000000000",
        }),
      });
      const body = await res.json();
      if (body.ok) {
        toast.success(
          "Mensaje de prueba enviado",
          body.demo ? "Simulado (sin token WhatsApp)" : `id: ${body.messageId}`,
        );
      } else {
        toast.error("No se pudo enviar", body.message ?? "Error desconocido");
      }
    } catch {
      toast.error("Error de red");
    } finally {
      setTesting(false);
    }
  }

  const templates = data.isDemo
    ? DEMO_TEMPLATES
    : data.whatsapp.connected
      ? NEW_TEMPLATES
      : [];

  return (
    <div>
      <PageHeader
        title="WhatsApp"
        description="Conexión, plantillas y envíos automáticos al WhatsApp del cliente."
        badge={
          <Badge
            tone={data.whatsapp.connected ? "green" : "amber"}
            withDot={data.whatsapp.connected}
            className="ml-2"
          >
            {data.whatsapp.connected ? "Conectado" : "Sin conectar"}
          </Badge>
        }
        actions={
          data.whatsapp.connected ? (
            <Button variant="primary" onClick={testSend} loading={testing}>
              <PlayCircle className="h-4 w-4" />
              Probar envío
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={() => {
                connectWhatsapp();
                toast.success("WhatsApp conectado");
              }}
            >
              <Link2 className="h-4 w-4" />
              Conectar WhatsApp
            </Button>
          )
        }
      />

      {!access.allowed && <SubscriptionBanner reason={access.reason} />}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Mensajes enviados"
          value={data.whatsapp.sentMonth}
          icon={<MessageCircle className="h-4 w-4" />}
          tone="green"
          hint="Este mes"
        />
        <StatCard
          label="Guías PDF enviadas"
          value={data.whatsapp.pdfsSent}
          icon={<FileText className="h-4 w-4" />}
          tone="blue"
          hint="Este mes"
        />
        <StatCard
          label="Plantillas activas"
          value={data.whatsapp.templates}
          icon={<CheckCircle2 className="h-4 w-4" />}
          tone="cyan"
          hint={data.whatsapp.connected ? "Aprobadas por Meta" : "Conecta WhatsApp"}
        />
        <StatCard
          label="Errores"
          value={data.whatsapp.errors}
          icon={<AlertTriangle className="h-4 w-4" />}
          tone="amber"
          hint="Mensajes rechazados"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-slate-200 bg-white shadow-card"
        >
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h3 className="text-base font-semibold text-sendura-ink">
                Plantillas
              </h3>
              <p className="text-xs text-slate-500">
                Mensajes automáticos para tus clientes.
              </p>
            </div>
          </div>
          {templates.length === 0 ? (
            <div className="p-6">
              <EmptyState
                icon={<MessageCircle className="h-5 w-5" />}
                title="Conecta WhatsApp para activar plantillas"
                description="Tus mensajes de confirmación, guía y entrega aparecerán aquí una vez conectes tu cuenta de WhatsApp Business."
              />
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {templates.map((t) => (
                <li
                  key={t.name}
                  className="flex items-center justify-between p-4 hover:bg-slate-50/60"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-sendura-ink">
                        {t.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {t.uses.toLocaleString("es-CO")} envíos
                      </div>
                    </div>
                  </div>
                  <Badge
                    tone={t.status === "active" ? "green" : "amber"}
                    withDot={t.status === "active"}
                  >
                    {t.status === "active" ? "Activa" : "Borrador"}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </motion.div>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <h4 className="text-sm font-semibold text-sendura-ink">
              Conexión
            </h4>
            <div className="mt-3 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Número configurado</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sendura-ink">
                  <Phone className="h-3.5 w-3.5" />
                  {data.whatsapp.phone ?? "—"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Estado</span>
                <Badge
                  tone={data.whatsapp.connected ? "green" : "neutral"}
                  withDot={data.whatsapp.connected}
                >
                  {data.whatsapp.connected ? "Conectado" : "Sin conectar"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Cuenta de negocio</span>
                <Badge tone={data.whatsapp.connected ? "blue" : "neutral"}>
                  {data.whatsapp.connected ? "Meta Verified" : "Pendiente"}
                </Badge>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-emerald-50/60 via-white to-cyan-50/40 p-5">
            <FileText className="h-5 w-5 text-emerald-500" />
            <p className="mt-2 text-sm font-semibold text-sendura-ink">
              Guía PDF automática.
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Cuando Sendura devuelva el PDF de la guía, puedes enviarlo
              automáticamente al WhatsApp del cliente.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
