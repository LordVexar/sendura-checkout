"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  PlayCircle,
  Save,
  Power,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { FlowDiagram } from "@/components/brand/flow-diagram";
import { useToast } from "@/components/ui/toast";
import {
  SubscriptionBanner,
  useFeatureAllowed,
} from "@/components/billing/feature-gate";
import { cn } from "@/lib/utils";

type Mode = "principal" | "adicional" | "manual";

export default function CityRouterPage() {
  const toast = useToast();
  const cityRouterAccess = useFeatureAllowed("city-router");
  const [active, setActive] = React.useState(true);
  const [mode, setMode] = React.useState<Mode>("principal");
  const [config, setConfig] = React.useState({
    askCity: true,
    hideAccel: true,
    redirectShopify: true,
    saveEvents: true,
    fallback: true,
  });
  const [previewRoute, setPreviewRoute] = React.useState<
    "sendura-local" | "shopify-nacional"
  >("sendura-local");

  return (
    <div>
      <PageHeader
        title="City Router"
        description="La lógica del botón inteligente que decide la mejor ruta para cada pedido."
        badge={
          <Badge tone={active ? "green" : "neutral"} withDot className="ml-2">
            {active ? "Activo" : "Inactivo"}
          </Badge>
        }
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => toast.info("Probando City Router...")}
            >
              <PlayCircle className="h-4 w-4" />
              Probar City Router
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (!cityRouterAccess.allowed) {
                  toast.error(
                    "Activa tu plan",
                    cityRouterAccess.reason,
                  );
                  return;
                }
                toast.success("Configuración guardada");
              }}
            >
              <Save className="h-4 w-4" />
              Guardar configuración
            </Button>
          </>
        }
      />

      {!cityRouterAccess.allowed && (
        <SubscriptionBanner reason={cityRouterAccess.reason} />
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {/* Estado */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-200 bg-gradient-to-br from-sendura-blue/[0.04] via-white to-cyan-50/40 p-5 shadow-card"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sendura-blue to-sendura-cyan text-white">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-sendura-ink">
                    Botón inteligente
                  </h3>
                  <p className="text-xs text-slate-500">
                    {active
                      ? "Tu botón Finalizar compra está enrutando pedidos."
                      : "El enrutamiento está pausado."}
                  </p>
                </div>
              </div>
              <Switch checked={active} onChange={setActive} />
            </div>
          </motion.div>

          {/* Modo */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <h3 className="text-base font-semibold text-sendura-ink">
              Modo del botón
            </h3>
            <p className="text-sm text-slate-500">
              Cómo se inyecta el botón Finalizar compra inteligente en tu tienda.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              {[
                {
                  id: "principal",
                  title: "Botón principal inteligente",
                  desc: "Reemplaza el botón Finalizar compra de Shopify.",
                },
                {
                  id: "adicional",
                  title: "Botón adicional",
                  desc: "Convive con el botón estándar de Shopify.",
                },
                {
                  id: "manual",
                  title: "Solo links manuales",
                  desc: "No modifica el carrito de Shopify.",
                },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id as Mode)}
                  className={cn(
                    "rounded-xl border p-4 text-left transition-all",
                    mode === m.id
                      ? "border-sendura-blue bg-blue-50/60 ring-2 ring-sendura-blue/15"
                      : "border-slate-200 bg-white hover:border-slate-300",
                  )}
                >
                  <div className="text-sm font-semibold text-sendura-ink">
                    {m.title}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{m.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-sendura-ink">
                  Preview visual
                </h3>
                <p className="text-sm text-slate-500">
                  Así ve el cliente el flujo en tu tienda.
                </p>
              </div>
              <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 p-1">
                {(["sendura-local", "shopify-nacional"] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setPreviewRoute(r)}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-xs font-medium",
                      previewRoute === r
                        ? "bg-slate-100 text-sendura-ink"
                        : "text-slate-500 hover:text-sendura-ink",
                    )}
                  >
                    {r === "sendura-local"
                      ? "Local · Bogotá"
                      : "Nacional · Cali"}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-5">
              <FlowDiagram highlighted={previewRoute} variant="light" />
            </div>
          </div>

          {/* Configuración */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <h3 className="text-base font-semibold text-sendura-ink">
              Configuración avanzada
            </h3>
            <p className="text-sm text-slate-500">
              Ajusta cómo se comporta el City Router.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {[
                {
                  k: "askCity" as const,
                  label: "Preguntar ciudad antes del checkout",
                  desc: "Modal de ciudad antes de redirigir al pago.",
                },
                {
                  k: "hideAccel" as const,
                  label: "Ocultar botones acelerados si aplica",
                  desc: "Shop Pay, Apple Pay, etc. se ocultan en ciudades Sendura.",
                },
                {
                  k: "redirectShopify" as const,
                  label: "Redirigir a Shopify si no hay cobertura",
                  desc: "Si la ciudad no es Sendura, sigue al checkout Shopify.",
                },
                {
                  k: "saveEvents" as const,
                  label: "Guardar eventos de ruta",
                  desc: "Histórico de decisiones para reportes.",
                },
                {
                  k: "fallback" as const,
                  label: "Activar fallback a Shopify si Sendura falla",
                  desc: "Si la API de Sendura no responde, redirige a Shopify.",
                },
              ].map((s) => (
                <div
                  key={s.k}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <Switch
                    checked={config[s.k]}
                    onChange={(v) => setConfig((c) => ({ ...c, [s.k]: v }))}
                    label={s.label}
                    description={s.desc}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <h4 className="text-sm font-semibold text-sendura-ink">
                Estado del sistema
              </h4>
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                ["Botón inteligente", active],
                ["Webhooks Shopify", true],
                ["API Sendura", true],
                ["WhatsApp", true],
              ].map(([label, ok]) => (
                <li
                  key={label as string}
                  className="flex items-center justify-between text-slate-600"
                >
                  <span>{label as string}</span>
                  <Badge tone={ok ? "green" : "red"} withDot>
                    {ok ? "OK" : "Caído"}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-cyan-50/60 via-white to-blue-50/40 p-5">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-sendura-ink">
              <Sparkles className="h-4 w-4 text-sendura-blue" />
              Tip
            </h4>
            <p className="mt-1 text-xs text-slate-600">
              Mantén el fallback activo. Si Sendura no responde, tu cliente
              completa la compra por Shopify sin interrupciones.
            </p>
            <Button
              size="sm"
              variant="outline"
              className="mt-3"
              onClick={() => toast.info("Probando enrutamiento...")}
            >
              <PlayCircle className="h-4 w-4" />
              Simular fallo de API
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
