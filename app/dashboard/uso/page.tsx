"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShoppingBag,
  LinkIcon,
  MessageCircle,
  ArrowUpRight,
  AlertTriangle,
  Gauge,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { PlanUsageBar } from "@/components/brand/plan-usage-bar";
import { StatCard } from "@/components/dashboard/stat-card";
import { useToast } from "@/components/ui/toast";
import { useAppData } from "@/lib/app-data";
import { statusLabel, statusTone } from "@/lib/subscription";
import { cn } from "@/lib/utils";

export default function UsoPage() {
  const toast = useToast();
  const data = useAppData();

  if (!data.plan) {
    return (
      <div>
        <PageHeader
          title="Uso del plan"
          description="Mira tu consumo de pedidos y los servicios incluidos."
          badge={
            <Badge tone="neutral" className="ml-2">
              Sin plan
            </Badge>
          }
        />
        <EmptyState
          icon={<Gauge className="h-5 w-5" />}
          title="Aún no has elegido un plan"
          description="Selecciona Starter, Growth o Pro para activar tu cuota mensual y empezar a procesar pedidos."
          action={
            <Link href="/dashboard/onboarding?step=2">
              <Button variant="gradient">
                <Sparkles className="h-4 w-4" />
                Elegir plan
              </Button>
            </Link>
          }
        />
      </div>
    );
  }

  const pct = Math.round((data.plan.ordersUsed / data.plan.ordersIncluded) * 100);
  const remaining = Math.max(0, data.plan.ordersIncluded - data.plan.ordersUsed);

  return (
    <div>
      <PageHeader
        title="Uso del plan"
        description="Mira tu consumo de pedidos y los servicios incluidos."
        badge={
          <Badge tone="blue" withDot className="ml-2">
            Plan {data.plan.name}
          </Badge>
        }
        actions={
          <Button
            variant="gradient"
            onClick={() => toast.info("Cambia de plan en cualquier momento")}
          >
            <ArrowUpRight className="h-4 w-4" />
            Mejorar plan
          </Button>
        }
      />

      <div className="mb-4 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:grid-cols-3">
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-500">
            Estado de suscripción
          </div>
          <div className="mt-1">
            <Badge
              tone={statusTone(data.subscription.status)}
              withDot={
                data.subscription.status === "active" ||
                data.subscription.status === "trialing"
              }
            >
              {statusLabel(data.subscription.status)}
            </Badge>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-500">
            Proveedor de cobro
          </div>
          <div className="mt-1 text-sm font-semibold text-sendura-ink">
            {data.subscription.provider === "shopify-billing"
              ? "Shopify Billing"
              : "—"}
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-500">
            Plan actual
          </div>
          <div className="mt-1 text-sm font-semibold text-sendura-ink">
            {data.plan?.name ?? "Sin plan"}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-sendura-blue/[0.05] via-white to-cyan-50/40 p-6 shadow-card"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Pedidos del mes
            </div>
            <div className="mt-2 flex items-end gap-3">
              <span className="text-4xl font-bold tracking-tight text-sendura-ink">
                {data.plan.ordersUsed.toLocaleString("es-CO")}
              </span>
              <span className="pb-1 text-sm text-slate-500">
                de {data.plan.ordersIncluded.toLocaleString("es-CO")} incluidos
              </span>
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Te quedan {remaining.toLocaleString("es-CO")} pedidos este mes.
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge tone={pct < 80 ? "green" : pct < 100 ? "amber" : "red"} withDot>
              {pct}% usado
            </Badge>
            {pct >= 80 && (
              <Badge tone="amber">
                <AlertTriangle className="h-3 w-3" />
                Alerta 80%
              </Badge>
            )}
          </div>
        </div>
        <div className="mt-6">
          <PlanUsageBar
            used={data.plan.ordersUsed}
            total={data.plan.ordersIncluded}
          />
        </div>
      </motion.div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Sendura Local"
          value={
            data.orders.filter((o) => o.route === "sendura-local").length ||
            (data.isDemo ? 1480 : 0)
          }
          icon={<Sparkles className="h-4 w-4" />}
          tone="cyan"
          hint="Pedidos enviados a Sendura"
        />
        <StatCard
          label="Shopify Nacional"
          value={
            data.orders.filter((o) => o.route === "shopify-nacional").length ||
            (data.isDemo ? 362 : 0)
          }
          icon={<ShoppingBag className="h-4 w-4" />}
          tone="purple"
          hint="Redirigidos a Shopify"
        />
        <StatCard
          label="Links manuales"
          value={data.manualLinks.length || (data.isDemo ? 184 : 0)}
          icon={<LinkIcon className="h-4 w-4" />}
          tone="blue"
          hint="Completados"
        />
        <StatCard
          label="Guías WhatsApp"
          value={data.whatsapp.pdfsSent}
          icon={<MessageCircle className="h-4 w-4" />}
          tone="green"
          hint="PDFs enviados"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <h3 className="text-sm font-semibold text-sendura-ink">
            Alertas del plan
          </h3>
          <div className="mt-3 space-y-2">
            {[
              { pct: 80, label: "80% del plan", color: "amber" },
              { pct: 100, label: "100% del plan", color: "red" },
            ].map((a) => (
              <div
                key={a.pct}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-4 py-3",
                  pct >= a.pct
                    ? a.color === "amber"
                      ? "border-amber-200 bg-amber-50/60"
                      : "border-red-200 bg-red-50/60"
                    : "border-slate-200 bg-white",
                )}
              >
                <div className="flex items-center gap-2 text-sm">
                  <AlertTriangle
                    className={
                      pct >= a.pct
                        ? a.color === "amber"
                          ? "h-4 w-4 text-amber-600"
                          : "h-4 w-4 text-red-600"
                        : "h-4 w-4 text-slate-400"
                    }
                  />
                  <span className="font-medium text-sendura-ink">
                    {a.label}
                  </span>
                </div>
                <Badge
                  tone={
                    pct >= a.pct
                      ? a.color === "amber"
                        ? "amber"
                        : "red"
                      : "neutral"
                  }
                >
                  {pct >= a.pct ? "Disparada" : "Sin disparar"}
                </Badge>
              </div>
            ))}
          </div>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => toast.success("Notificaciones actualizadas")}
          >
            Configurar notificaciones
          </Button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <h3 className="text-sm font-semibold text-sendura-ink">
            Historial mensual
          </h3>
          {data.usageHistory.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
              Cuando proceses pedidos, verás aquí tu historial mes a mes.
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
                    <th className="pb-3">Mes</th>
                    <th className="pb-3 text-right">Sendura</th>
                    <th className="pb-3 text-right">Shopify</th>
                    <th className="pb-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {data.usageHistory.map((m) => (
                    <tr key={m.month} className="border-t border-slate-100">
                      <td className="py-3 font-medium text-sendura-ink">
                        {m.month}
                      </td>
                      <td className="py-3 text-right text-slate-700">
                        {m.sendura.toLocaleString("es-CO")}
                      </td>
                      <td className="py-3 text-right text-slate-700">
                        {m.shopify.toLocaleString("es-CO")}
                      </td>
                      <td className="py-3 text-right font-semibold text-sendura-ink">
                        {(m.sendura + m.shopify).toLocaleString("es-CO")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
