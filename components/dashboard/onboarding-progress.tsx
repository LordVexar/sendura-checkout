"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  Circle,
  Store,
  CreditCard,
  ShoppingBag,
  MapPin,
  Sparkles,
  PlayCircle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppData } from "@/lib/app-data";
import { cn } from "@/lib/utils";

export function OnboardingProgressPanel() {
  const data = useAppData();
  const ob = data.onboarding;

  const steps: {
    key: keyof typeof ob;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    href: string;
    cta: string;
  }[] = [
    {
      key: "storeCreated",
      title: "Tienda creada",
      description: "Datos básicos de tu negocio.",
      icon: Store,
      href: "/dashboard/onboarding?step=1",
      cta: "Completar datos",
    },
    {
      key: "planSelected",
      title: "Plan seleccionado",
      description: "Elige el plan según tu volumen.",
      icon: CreditCard,
      href: "/dashboard/onboarding?step=2",
      cta: "Elegir plan",
    },
    {
      key: "shopifyConnected",
      title: "Shopify conectado",
      description: "Instala la app y activa el embed.",
      icon: ShoppingBag,
      href: "/dashboard/shopify",
      cta: "Conectar Shopify",
    },
    {
      key: "coverageConfigured",
      title: "Cobertura configurada",
      description: "Define las ciudades Sendura Local.",
      icon: MapPin,
      href: "/dashboard/cobertura",
      cta: "Configurar cobertura",
    },
    {
      key: "cityRouterActive",
      title: "City Router activo",
      description: "Activa el botón inteligente.",
      icon: Sparkles,
      href: "/dashboard/city-router",
      cta: "Activar router",
    },
    {
      key: "tested",
      title: "Pruebas completadas",
      description: "Verifica una compra local y otra nacional.",
      icon: PlayCircle,
      href: "/dashboard/onboarding?step=6",
      cta: "Probar ciudades",
    },
  ];

  const completed = steps.filter((s) => ob[s.key]).length;
  const pct = Math.round((completed / steps.length) * 100);
  const nextStep = steps.find((s) => !ob[s.key]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-white to-blue-50/40 shadow-card"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sendura-blue/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sendura-cyan/[0.07] blur-3xl" />

      <div className="relative grid grid-cols-1 gap-8 p-6 md:grid-cols-[1.1fr_1fr] md:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-sendura-blue shadow-soft">
            <Sparkles className="h-3 w-3" />
            Onboarding · {pct}% completado
          </div>
          <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight text-sendura-ink md:text-3xl">
            Termina de configurar Sendura Checkout
          </h2>
          <p className="mt-2 max-w-md text-sm text-slate-600">
            Conecta tu tienda, configura cobertura y activa el City Router para
            empezar a procesar pedidos.
          </p>

          <div className="mt-5">
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-sendura-blue to-sendura-cyan"
              />
            </div>
            <div className="mt-1.5 text-xs text-slate-500">
              {completed} de {steps.length} pasos completados
            </div>
          </div>

          {nextStep && (
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={nextStep.href}>
                <Button variant="gradient">
                  {nextStep.cta}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dashboard/onboarding">
                <Button variant="outline">Ver tour de onboarding</Button>
              </Link>
            </div>
          )}
        </div>

        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {steps.map((s, i) => {
            const done = ob[s.key];
            const Icon = s.icon;
            return (
              <motion.li
                key={s.key}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <Link
                  href={s.href}
                  className={cn(
                    "group flex items-start gap-3 rounded-2xl border p-3.5 transition-all",
                    done
                      ? "border-emerald-200 bg-emerald-50/40"
                      : "border-slate-200 bg-white hover:border-sendura-blue hover:bg-blue-50/30",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                      done
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 text-slate-500 group-hover:bg-sendura-blue group-hover:text-white",
                    )}
                  >
                    {done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-sendura-ink">
                      {s.title}
                      {done && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                          listo
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {s.description}
                    </p>
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </motion.section>
  );
}
