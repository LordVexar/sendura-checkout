"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Package,
  Sparkles,
  ShoppingBag,
  LinkIcon,
  MessageCircle,
  CheckCircle2,
  TrendingUp,
  Gauge,
  Rocket,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { OrdersTable } from "@/components/dashboard/orders-table";
import { DistributionChart } from "@/components/dashboard/distribution-chart";
import { PlanUsageBar } from "@/components/brand/plan-usage-bar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { OnboardingProgressPanel } from "@/components/dashboard/onboarding-progress";
import { useAppData } from "@/lib/app-data";
import { formatCOP } from "@/lib/utils";

export default function DashboardHome() {
  const data = useAppData();
  const title = data.user
    ? data.isOnboardingComplete
      ? `Bienvenido, ${data.user.name.split(" ")[0]}`
      : "Termina de configurar Sendura Checkout"
    : "Bienvenido a Sendura Checkout";

  return (
    <div>
      <PageHeader
        title={title}
        description={
          data.store && data.isOnboardingComplete
            ? `Resumen operativo de ${data.store.name}.`
            : "Configura tu operación para empezar a procesar pedidos."
        }
        badge={
          data.shopify.connected && data.cityRouterActive ? (
            <Badge tone="green" withDot className="ml-2">
              Sistema activo
            </Badge>
          ) : (
            <Badge tone="amber" className="ml-2">
              En configuración
            </Badge>
          )
        }
        actions={
          <>
            <Link href="/dashboard/checkout-manual">
              <Button variant="outline">
                <LinkIcon className="h-4 w-4" />
                Generar link
              </Button>
            </Link>
            <Link href="/dashboard/pedidos">
              <Button variant="primary">
                <Package className="h-4 w-4" />
                Ver pedidos
              </Button>
            </Link>
          </>
        }
      />

      {/* Onboarding progress panel solo si no está completo */}
      {!data.isOnboardingComplete && (
        <div className="mb-6">
          <OnboardingProgressPanel />
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Pedidos hoy"
          value={data.stats.ordersToday}
          icon={<Package className="h-4 w-4" />}
          tone="blue"
          hint={
            data.stats.ordersToday === 0
              ? "Sin pedidos aún"
              : "vs ayer"
          }
        />
        <StatCard
          label="Enviados a Sendura"
          value={data.stats.senduraToday}
          icon={<Sparkles className="h-4 w-4" />}
          tone="cyan"
          hint="Sendura Local"
        />
        <StatCard
          label="Enviados a Shopify"
          value={data.stats.shopifyToday}
          icon={<ShoppingBag className="h-4 w-4" />}
          tone="purple"
          hint="Shopify Nacional"
        />
        <StatCard
          label="Checkouts manuales"
          value={data.stats.manualToday}
          icon={<LinkIcon className="h-4 w-4" />}
          tone="green"
          hint="Links completados"
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Guías por WhatsApp"
          value={data.stats.whatsappToday}
          icon={<MessageCircle className="h-4 w-4" />}
          tone="green"
          hint="PDFs enviados hoy"
        />
        <StatCard
          label="Duplicados evitados"
          value={data.stats.duplicatesAvoided}
          icon={<CheckCircle2 className="h-4 w-4" />}
          tone="blue"
          hint="Este mes"
        />
        <StatCard
          label="Ahorro estimado"
          value={data.stats.estimatedSaving}
          format={(n) => formatCOP(n)}
          icon={<TrendingUp className="h-4 w-4" />}
          tone="amber"
          hint="Operación · este mes"
        />
        <StatCard
          label="Uso del plan"
          value={
            data.plan
              ? Math.round(
                  (data.plan.ordersUsed / data.plan.ordersIncluded) * 100,
                )
              : 0
          }
          format={(n) => `${Math.round(n)}%`}
          icon={<Gauge className="h-4 w-4" />}
          tone="purple"
          hint={
            data.plan
              ? `${data.plan.ordersUsed} / ${data.plan.ordersIncluded}`
              : "Sin plan"
          }
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card lg:col-span-2"
        >
          <div className="mb-3 flex items-start justify-between">
            <div>
              <h3 className="text-sm font-semibold text-sendura-ink">
                Distribución por ruta
              </h3>
              <p className="text-xs text-slate-500">
                Sendura Local vs Shopify Nacional · últimos meses
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                <span className="h-2 w-2 rounded-full bg-sendura-blue" />
                Sendura Local
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                <span className="h-2 w-2 rounded-full bg-violet-500" />
                Shopify Nacional
              </span>
            </div>
          </div>
          {data.usageHistory.length === 0 ? (
            <EmptyState
              icon={<TrendingUp className="h-5 w-5" />}
              title="Aún no hay historial"
              description="Cuando empieces a procesar pedidos, verás aquí la distribución por ruta."
            />
          ) : (
            <DistributionChart data={data.usageHistory} />
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="space-y-4"
        >
          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-sendura-blue/[0.05] via-white to-cyan-50/40 p-5 shadow-card">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sendura-blue to-sendura-cyan text-white shadow-[0_4px_12px_-4px_rgba(37,99,235,0.7)]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-sendura-ink">
                  {data.shopify.connected && data.cityRouterActive
                    ? "Sistema activo"
                    : "Sistema en pausa"}
                </h3>
                <p className="text-xs text-slate-500">
                  {data.shopify.connected && data.cityRouterActive
                    ? "City Router enrutando pedidos"
                    : "Termina de conectar para empezar"}
                </p>
              </div>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm">
              <StatusRow
                ok={data.shopify.appInstalled}
                label="App Shopify instalada"
              />
              <StatusRow
                ok={data.cityRouterActive}
                label="Botón Finalizar compra activo"
              />
              <StatusRow
                ok={data.coverageCities.length > 0}
                label="Cobertura local configurada"
              />
              <StatusRow
                ok={data.whatsapp.connected}
                label="WhatsApp conectado"
              />
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-sendura-ink">
                Uso del plan
              </h3>
              <Badge tone={data.plan ? "blue" : "neutral"}>
                {data.plan ? `Plan ${data.plan.name}` : "Sin plan"}
              </Badge>
            </div>
            {data.plan ? (
              <div className="mt-3">
                <PlanUsageBar
                  used={data.plan.ordersUsed}
                  total={data.plan.ordersIncluded}
                />
              </div>
            ) : (
              <div className="mt-3 rounded-xl border border-dashed border-slate-200 p-3 text-xs text-slate-500">
                Elige un plan para ver tu uso aquí.
              </div>
            )}
            <Link
              href={data.plan ? "/dashboard/uso" : "/dashboard/onboarding?step=2"}
              className="mt-4 inline-flex text-xs font-semibold text-sendura-blue hover:underline"
            >
              {data.plan ? "Ver detalle del plan" : "Elegir plan"} →
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-sendura-ink">
            Pedidos recientes
          </h3>
          <Link
            href="/dashboard/pedidos"
            className="text-xs font-semibold text-sendura-blue hover:underline"
          >
            Ver todos →
          </Link>
        </div>
        {data.orders.length === 0 ? (
          <EmptyState
            icon={<Package className="h-5 w-5" />}
            title="Todavía no hay pedidos procesados"
            description="Cuando un cliente complete una compra a través del City Router, lo verás aquí."
            action={
              <Link href="/dashboard/checkout-manual">
                <Button variant="primary">
                  <Rocket className="h-4 w-4" />
                  Crear primer link manual
                </Button>
              </Link>
            }
          />
        ) : (
          <OrdersTable data={data.orders} />
        )}
      </div>
    </div>
  );
}

function StatusRow({ ok, label }: { ok: boolean; label: string }) {
  return (
    <li
      className={`flex items-center gap-2 ${
        ok ? "text-slate-700" : "text-slate-400"
      }`}
    >
      <span
        className={`flex h-4 w-4 items-center justify-center rounded-full ${
          ok
            ? "bg-emerald-500 text-white"
            : "border border-slate-300 bg-white text-slate-400"
        }`}
      >
        {ok ? <CheckCircle2 className="h-3 w-3" /> : null}
      </span>
      {label}
    </li>
  );
}
