"use client";

import * as React from "react";
import Link from "next/link";
import { Lock, Sparkles, AlertTriangle } from "lucide-react";
import { useAppData } from "@/lib/app-data";
import {
  canUseFeature,
  isSubscriptionActive,
  type Feature,
} from "@/lib/subscription";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface FeatureGateProps {
  feature: Feature;
  children: React.ReactNode;
  fallback?: React.ReactNode;
  /** Si es true, muestra el banner pero deja pasar la UI (para overlays informativos). */
  softOnly?: boolean;
}

export function FeatureGate({
  feature,
  children,
  fallback,
  softOnly,
}: FeatureGateProps) {
  const data = useAppData();
  const decision = canUseFeature(feature, data.subscription);

  if (decision.allowed) return <>{children}</>;
  if (softOnly) {
    return (
      <>
        <SubscriptionBanner reason={decision.reason} />
        {children}
      </>
    );
  }
  return <>{fallback ?? <SubscriptionLocked reason={decision.reason} />}</>;
}

export function SubscriptionBanner({ reason }: { reason?: string }) {
  const data = useAppData();
  const nextHref = !data.plan
    ? "/precios"
    : !data.shopify.connected
      ? "/dashboard/shopify"
      : "/dashboard/shopify";
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 px-4 py-3">
      <div className="flex items-start gap-2">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <div>
          <div className="text-sm font-semibold text-amber-900">
            Activa tu plan para empezar a procesar pedidos.
          </div>
          {reason && (
            <p className="mt-0.5 text-xs text-amber-800/80">{reason}</p>
          )}
        </div>
      </div>
      <Link href={nextHref}>
        <Button size="sm" variant="primary">
          <Sparkles className="h-4 w-4" />
          {data.plan ? "Aprobar plan en Shopify" : "Elegir plan"}
        </Button>
      </Link>
    </div>
  );
}

export function SubscriptionLocked({ reason }: { reason?: string }) {
  const data = useAppData();
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-10 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-card">
        <Lock className="h-5 w-5 text-slate-500" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-sendura-ink">
        Función bloqueada
      </h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
        {reason ?? "Activa tu plan para empezar a procesar pedidos."}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {!data.plan ? (
          <Link href="/precios">
            <Button variant="gradient">
              <Sparkles className="h-4 w-4" />
              Elegir plan
            </Button>
          </Link>
        ) : !data.shopify.connected ? (
          <Link href="/dashboard/shopify">
            <Button variant="primary">Conectar Shopify</Button>
          </Link>
        ) : (
          <Link href="/dashboard/shopify">
            <Button variant="primary">Aprobar plan en Shopify</Button>
          </Link>
        )}
        <Link href="/dashboard">
          <Button variant="outline">Volver al resumen</Button>
        </Link>
      </div>
    </div>
  );
}

export function useFeatureAllowed(feature: Feature) {
  const data = useAppData();
  return canUseFeature(feature, data.subscription);
}

export function useSubscriptionActive() {
  const data = useAppData();
  return isSubscriptionActive(data.subscription);
}
