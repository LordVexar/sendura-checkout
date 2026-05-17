"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
  PlayCircle,
  Link2,
  ShieldCheck,
  Sparkles,
  AlertTriangle,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { useAppData } from "@/lib/app-data";
import { useUserStore } from "@/lib/user-store";
import { SHOPIFY_INSTALL_MODE, SHOPIFY_APP_INSTALL_URL } from "@/lib/config";
import { statusLabel, statusTone } from "@/lib/subscription";
import { ShopifyInstallDialog } from "@/components/dashboard/shopify-install-dialog";
import { buildShopifyAdminUrl } from "@/lib/shopify";

export default function ShopifyPage() {
  const toast = useToast();
  const data = useAppData();
  const connectShopify = useUserStore((s) => s.connectShopify);
  const setSubscriptionStatus = useUserStore(
    (s) => s.setSubscriptionStatus,
  );
  const setCityRouterActive = useUserStore((s) => s.setCityRouterActive);

  const [installOpen, setInstallOpen] = React.useState(false);

  const status = data.subscription.status;
  const sub = data.subscription;

  const checklist = [
    { label: "App instalada", done: data.shopify.appInstalled },
    {
      label: "Plan aprobado en Shopify Billing",
      done: status === "active" || status === "trialing",
    },
    { label: "Cobertura configurada", done: data.coverageCities.length > 0 },
    {
      label: "Botón Finalizar compra activo",
      done: data.shopify.smartButton,
    },
    {
      label: "Prueba local completada",
      done: data.isDemo || data.onboarding.tested,
    },
    {
      label: "Prueba nacional completada",
      done: data.isDemo || data.onboarding.tested,
    },
  ];

  function handleApprovePlan() {
    if (!data.shopify.connected) {
      toast.error("Conecta Shopify primero");
      return;
    }
    if (SHOPIFY_INSTALL_MODE === "external_url" && SHOPIFY_APP_INSTALL_URL) {
      try {
        const url = new URL(SHOPIFY_APP_INSTALL_URL);
        url.searchParams.set("step", "billing");
        if (data.shopify.shopDomain)
          url.searchParams.set("shop", data.shopify.shopDomain);
        if (sub.planId) url.searchParams.set("plan", sub.planId);
        url.searchParams.set(
          "returnUrl",
          `${window.location.origin}/dashboard/shopify`,
        );
        toast.success("Abriendo Shopify Billing");
        window.location.href = url.toString();
        return;
      } catch {
        // fallthrough
      }
    }
    if (SHOPIFY_INSTALL_MODE === "oauth") {
      window.location.href = `/api/shopify/billing/create?plan=${sub.planId ?? ""}`;
      return;
    }
    // Simulación: marcamos como activa para QA
    setSubscriptionStatus("active");
    toast.success(
      "Plan activado (simulado)",
      "Configura SHOPIFY_APP_INSTALL_URL para el flujo real.",
    );
  }

  function handleActivateSmartButton() {
    if (status !== "active" && status !== "trialing") {
      toast.error("Aprueba tu plan primero");
      return;
    }
    setCityRouterActive(true);
    toast.success("Botón Finalizar compra activo");
  }

  function handleOpenAdmin() {
    if (!data.shopify.shopDomain) {
      toast.error("Sin shop domain configurado");
      return;
    }
    window.open(buildShopifyAdminUrl(data.shopify.shopDomain), "_blank");
  }

  function handleTestCart() {
    if (!data.shopify.shopDomain) {
      toast.error("Conecta tu tienda Shopify primero");
      return;
    }
    toast.success("Abriendo carrito de prueba");
    window.open(
      `https://${data.shopify.shopDomain}/cart`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <div>
      <PageHeader
        title="Shopify"
        description="Conexión, estado y configuración de tu tienda Shopify con Sendura Checkout."
        badge={
          <Badge
            tone={statusTone(status)}
            withDot={status === "active" || status === "trialing"}
            className="ml-2"
          >
            {statusLabel(status)}
          </Badge>
        }
        actions={
          <>
            <Button
              variant="outline"
              onClick={handleTestCart}
              disabled={!data.shopify.connected}
            >
              <PlayCircle className="h-4 w-4" />
              Probar carrito
            </Button>
            <Button
              variant="dark"
              onClick={handleOpenAdmin}
              disabled={!data.shopify.connected}
            >
              <ExternalLink className="h-4 w-4" />
              Abrir Shopify Admin
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {/* Connection status */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={
                  data.shopify.connected
                    ? "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"
                    : "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500"
                }
              >
                <ShoppingBag className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold text-sendura-ink">
                  Conexión con Shopify
                </h3>
                <p className="truncate text-xs text-slate-500">
                  {data.shopify.connected
                    ? `${data.shopify.shopDomain ?? "Conectada"} · ${statusLabel(status)}`
                    : "Aún no tienes una tienda Shopify conectada."}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {data.shopify.connected ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setInstallOpen(true)}
                  >
                    <RefreshCw className="h-4 w-4" />
                    Reinstalar
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setInstallOpen(true)}
                  >
                    <Link2 className="h-4 w-4" />
                    Conectar Shopify
                  </Button>
                )}

                {data.shopify.connected && (
                  <>
                    {(status === "active" || status === "trialing") ? (
                      <Button
                        variant="success"
                        size="sm"
                        onClick={handleActivateSmartButton}
                        disabled={data.shopify.smartButton}
                      >
                        <Sparkles className="h-4 w-4" />
                        {data.shopify.smartButton
                          ? "Botón activo"
                          : "Activar botón Finalizar compra"}
                      </Button>
                    ) : (
                      <Button
                        variant="gradient"
                        size="sm"
                        onClick={handleApprovePlan}
                      >
                        <Sparkles className="h-4 w-4" />
                        Aprobar plan en Shopify
                      </Button>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Banner si falta cobro */}
            {data.shopify.connected &&
              status !== "active" &&
              status !== "trialing" && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/60 px-3 py-2.5 text-sm">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <div className="text-amber-900">
                    <div className="font-semibold">
                      Activa tu plan para empezar a procesar pedidos.
                    </div>
                    <p className="mt-0.5 text-xs text-amber-800/80">
                      El cobro se aprueba en Shopify Billing. Una vez aprobado,
                      la suscripción quedará en estado{" "}
                      <span className="font-semibold">active</span> o{" "}
                      <span className="font-semibold">trialing</span>.
                    </p>
                  </div>
                </div>
              )}

            {/* Rows */}
            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
              <StatRow
                label="Shop domain"
                value={data.shopify.shopDomain ?? "—"}
                mono
              />
              <StatRow
                label="App instalada"
                badge={
                  data.shopify.appInstalled ? (
                    <Badge tone="green" withDot>
                      Sí
                    </Badge>
                  ) : (
                    <Badge tone="neutral">Pendiente</Badge>
                  )
                }
              />
              <StatRow
                label="App embed activo"
                badge={
                  data.shopify.appEmbed ? (
                    <Badge tone="green" withDot>
                      Activo
                    </Badge>
                  ) : (
                    <Badge tone="amber">Pendiente</Badge>
                  )
                }
              />
              <StatRow
                label="Webhooks activos"
                badge={
                  data.shopify.webhooks ? (
                    <Badge tone="green" withDot>
                      5/5 activos
                    </Badge>
                  ) : (
                    <Badge tone="neutral">Sin suscribir</Badge>
                  )
                }
              />
              <StatRow
                label="Plan en Shopify Billing"
                badge={
                  <Badge tone={statusTone(status)} withDot={status === "active"}>
                    {statusLabel(status)}
                  </Badge>
                }
              />
              <StatRow
                label="Botón inteligente"
                badge={
                  data.shopify.smartButton ? (
                    <Badge tone="green" withDot>
                      Activo
                    </Badge>
                  ) : (
                    <Badge tone="amber">Inactivo</Badge>
                  )
                }
              />
            </div>
          </motion.div>

          {/* Checklist */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="text-base font-semibold text-sendura-ink">
              Checklist de instalación
            </h3>
            <p className="text-sm text-slate-500">
              Completa estos pasos para asegurar el funcionamiento óptimo.
            </p>
            <ul className="mt-4 space-y-2">
              {checklist.map((c, i) => (
                <li
                  key={c.label}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={
                        c.done
                          ? "flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white"
                          : "flex h-7 w-7 items-center justify-center rounded-full bg-slate-200 text-slate-600 text-xs font-bold"
                      }
                    >
                      {c.done ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                    </span>
                    <span className="text-sm font-medium text-sendura-ink">
                      {c.label}
                    </span>
                  </div>
                  {c.done ? (
                    <Badge tone="green" withDot>
                      Listo
                    </Badge>
                  ) : (
                    <Badge tone="amber">Pendiente</Badge>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-emerald-50/60 via-white to-cyan-50/40 p-5">
            <ShieldCheck className="h-6 w-6 text-emerald-500" />
            <h4 className="mt-3 text-sm font-semibold text-sendura-ink">
              Tu tienda sigue igual.
            </h4>
            <p className="mt-1 text-xs text-slate-600">
              Sendura solo decide el checkout correcto. No tocamos tu tema, ni
              tus productos, ni tus pedidos en Shopify.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <h4 className="text-sm font-semibold text-sendura-ink">
              Configuración técnica
            </h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li className="flex items-center justify-between">
                <span className="text-slate-500">Modo instalación</span>
                <Badge tone="neutral">{SHOPIFY_INSTALL_MODE}</Badge>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-slate-500">Install URL</span>
                <Badge tone={SHOPIFY_APP_INSTALL_URL ? "green" : "amber"}>
                  {SHOPIFY_APP_INSTALL_URL ? "Configurada" : "Sin configurar"}
                </Badge>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <h4 className="text-sm font-semibold text-sendura-ink">
              Webhooks suscritos
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              {[
                "checkouts/create",
                "orders/create",
                "orders/updated",
                "orders/cancelled",
                "fulfillments/create",
                "app/uninstalled",
              ].map((w) => (
                <li
                  key={w}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5"
                >
                  <span className="font-mono">{w}</span>
                  <Badge
                    tone={data.shopify.webhooks ? "green" : "neutral"}
                    withDot={data.shopify.webhooks}
                  >
                    {data.shopify.webhooks ? "OK" : "—"}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <ShopifyInstallDialog
        open={installOpen}
        installMode={SHOPIFY_INSTALL_MODE}
        externalInstallUrl={SHOPIFY_APP_INSTALL_URL}
        defaultShopDomain={data.shopify.shopDomain ?? ""}
        planId={sub.planId}
        onClose={() => setInstallOpen(false)}
        onLocalConnect={(domain) => {
          connectShopify(domain);
          toast.success("Tienda conectada", domain);
          setInstallOpen(false);
        }}
      />
    </div>
  );
}

function StatRow({
  label,
  value,
  badge,
  mono,
}: {
  label: string;
  value?: string;
  badge?: React.ReactNode;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
      <span className="text-xs uppercase tracking-wide text-slate-500">
        {label}
      </span>
      {value ? (
        <span
          className={
            mono
              ? "truncate font-mono text-xs text-sendura-ink"
              : "truncate text-sm font-semibold text-sendura-ink"
          }
        >
          {value}
        </span>
      ) : (
        badge
      )}
    </div>
  );
}
