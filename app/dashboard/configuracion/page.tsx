"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  User,
  Building2,
  Bell,
  KeyRound,
  Plug,
  Trash2,
  Save,
  Globe,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useToast } from "@/components/ui/toast";
import { useUserStore } from "@/lib/user-store";
import { useAppData } from "@/lib/app-data";

export default function ConfiguracionPage() {
  const toast = useToast();
  const data = useAppData();
  const resetAccount = useUserStore((s) => s.resetAccount);
  const [confirmReset, setConfirmReset] = React.useState(false);
  const [notifs, setNotifs] = React.useState({
    alert80: true,
    alert100: true,
    orderErrors: true,
    weeklyDigest: false,
  });

  return (
    <div>
      <PageHeader
        title="Configuración"
        description="Datos de tu cuenta, tienda, notificaciones e integraciones."
        badge={
          <Badge tone="neutral" withDot className="ml-2">
            Cuenta
          </Badge>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {/* Cuenta */}
          <SectionCard
            icon={<User className="h-4 w-4" />}
            title="Datos del administrador"
            description="Información personal del dueño de la cuenta."
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input
                label="Nombre"
                defaultValue={data.user?.name ?? ""}
                placeholder="Tu nombre"
              />
              <Input
                label="Email"
                type="email"
                defaultValue={data.user?.email ?? ""}
                placeholder="tu@correo.com"
              />
              <Input
                label="Teléfono"
                defaultValue={data.user?.phone ?? ""}
                placeholder="+57 300 000 0000"
              />
              <Input label="Rol" defaultValue={data.user?.role ?? "Admin"} disabled />
            </div>
            <div className="mt-5 flex justify-end">
              <Button
                variant="primary"
                onClick={() => toast.success("Cambios guardados")}
              >
                <Save className="h-4 w-4" />
                Guardar cambios
              </Button>
            </div>
          </SectionCard>

          {/* Tienda */}
          <SectionCard
            icon={<Building2 className="h-4 w-4" />}
            title="Datos de la tienda"
            description="Información comercial que verán tus clientes."
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input
                label="Nombre de la tienda"
                defaultValue={data.store?.name ?? ""}
                placeholder="Tu marca"
              />
              <Input
                label="Shop domain"
                defaultValue={data.store?.shopDomain ?? ""}
                placeholder="tu-tienda.myshopify.com"
                icon={<Globe className="h-4 w-4" />}
              />
              <Input
                label="NIT / RUT"
                placeholder="900.123.456-7"
              />
              <Input label="País" defaultValue="Colombia" disabled />
            </div>
            <div className="mt-5 flex justify-end">
              <Button
                variant="primary"
                onClick={() => toast.success("Tienda actualizada")}
              >
                <Save className="h-4 w-4" />
                Guardar cambios
              </Button>
            </div>
          </SectionCard>

          {/* Notificaciones */}
          <SectionCard
            icon={<Bell className="h-4 w-4" />}
            title="Notificaciones"
            description="Define cuándo te avisamos por email."
          >
            <div className="space-y-3">
              {[
                {
                  k: "alert80" as const,
                  label: "Alerta al 80% del plan",
                  desc: "Te avisamos cuando uses el 80% de tu cuota.",
                },
                {
                  k: "alert100" as const,
                  label: "Alerta al 100% del plan",
                  desc: "Avisos cuando se agote tu cuota mensual.",
                },
                {
                  k: "orderErrors" as const,
                  label: "Errores de pedidos",
                  desc: "Si Sendura rechaza una orden (SKU, cobertura, etc).",
                },
                {
                  k: "weeklyDigest" as const,
                  label: "Resumen semanal",
                  desc: "Reporte de operación cada lunes.",
                },
              ].map((s) => (
                <div
                  key={s.k}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <Switch
                    checked={notifs[s.k]}
                    onChange={(v) => setNotifs((n) => ({ ...n, [s.k]: v }))}
                    label={s.label}
                    description={s.desc}
                  />
                </div>
              ))}
            </div>
          </SectionCard>

          {/* API */}
          <SectionCard
            icon={<KeyRound className="h-4 w-4" />}
            title="Claves de API"
            description="Para conectar Sendura Checkout desde sistemas externos."
          >
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-mono text-xs text-slate-500">
                  pk_live_•••• •••• •••• 4f8a
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toast.info("Genera tu key desde un Account Manager")}
                >
                  Rotar
                </Button>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Conecta tu token de Sendura desde el archivo{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px]">
                .env.local
              </code>{" "}
              usando{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px]">
                SENDURA_API_TOKEN
              </code>
              .
            </p>
          </SectionCard>

          {/* Peligro */}
          <SectionCard
            icon={<AlertTriangle className="h-4 w-4 text-red-500" />}
            title="Zona de peligro"
            description="Estas acciones no se pueden deshacer."
            danger
          >
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50/40 p-4">
              <div>
                <div className="text-sm font-semibold text-sendura-ink">
                  Reiniciar cuenta local
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  Borra los datos guardados en este navegador. Útil para volver
                  a empezar el onboarding.
                </p>
              </div>
              <Button variant="danger" onClick={() => setConfirmReset(true)}>
                <Trash2 className="h-4 w-4" />
                Reiniciar
              </Button>
            </div>
          </SectionCard>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <Card>
            <div className="border-b border-slate-100 p-5">
              <h4 className="text-sm font-semibold text-sendura-ink">
                Integraciones
              </h4>
            </div>
            <ul className="divide-y divide-slate-100 text-sm">
              <IntegrationRow
                label="Shopify"
                ok={data.shopify.connected}
                detail={data.shopify.shopDomain ?? "Sin tienda conectada"}
              />
              <IntegrationRow
                label="Sendura API"
                ok={!data.isDemo ? true : true}
                detail="https://sendura.edgasanc.com"
              />
              <IntegrationRow
                label="WhatsApp"
                ok={data.whatsapp.connected}
                detail={data.whatsapp.phone ?? "Sin conectar"}
              />
            </ul>
          </Card>

          <Card>
            <div className="border-b border-slate-100 p-5">
              <h4 className="text-sm font-semibold text-sendura-ink">
                Plan
              </h4>
            </div>
            <div className="p-5 text-sm">
              <div className="text-slate-500">Plan actual</div>
              <div className="mt-1 text-base font-bold text-sendura-ink">
                {data.plan?.name ?? "Sin plan"}
              </div>
            </div>
          </Card>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="¿Reiniciar cuenta local?"
        description="Vas a borrar tu sesión y todos los datos guardados en este navegador (cobertura, links manuales, onboarding). Esta acción no se puede deshacer."
        confirmLabel="Reiniciar cuenta"
        onClose={() => setConfirmReset(false)}
        onConfirm={() => {
          resetAccount();
          toast.success("Cuenta reiniciada");
        }}
      />
    </div>
  );
}

function SectionCard({
  icon,
  title,
  description,
  children,
  danger,
}: {
  icon: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={
        danger
          ? "rounded-2xl border border-red-200 bg-white p-6 shadow-card"
          : "rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
      }
    >
      <div className="flex items-center gap-2">
        <span
          className={
            danger
              ? "inline-flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500"
              : "inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600"
          }
        >
          {icon}
        </span>
        <div>
          <h3 className="text-base font-semibold text-sendura-ink">{title}</h3>
          {description && (
            <p className="text-xs text-slate-500">{description}</p>
          )}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </motion.div>
  );
}

function IntegrationRow({
  label,
  ok,
  detail,
}: {
  label: string;
  ok: boolean;
  detail: string;
}) {
  return (
    <li className="flex items-center justify-between gap-3 p-4">
      <div>
        <div className="flex items-center gap-2 text-sm font-semibold text-sendura-ink">
          <Plug className="h-4 w-4 text-slate-400" />
          {label}
        </div>
        <div className="mt-0.5 truncate text-xs text-slate-500">{detail}</div>
      </div>
      {ok ? (
        <Badge tone="green" withDot>
          OK
        </Badge>
      ) : (
        <Badge tone="amber">Pendiente</Badge>
      )}
    </li>
  );
}
