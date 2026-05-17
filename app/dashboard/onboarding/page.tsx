"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Store,
  CreditCard,
  ShoppingBag,
  MapPin,
  Sparkles,
  PlayCircle,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/dashboard/page-header";
import { useToast } from "@/components/ui/toast";
import { FlowDiagram } from "@/components/brand/flow-diagram";
import { useUserStore } from "@/lib/user-store";
import { PRICING_PLANS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, title: "Crear tienda", icon: Store, key: "storeCreated" as const },
  { id: 2, title: "Elegir plan", icon: CreditCard, key: "planSelected" as const },
  {
    id: 3,
    title: "Conectar Shopify",
    icon: ShoppingBag,
    key: "shopifyConnected" as const,
  },
  {
    id: 4,
    title: "Configurar cobertura",
    icon: MapPin,
    key: "coverageConfigured" as const,
  },
  {
    id: 5,
    title: "Activar Finalizar compra",
    icon: Sparkles,
    key: "cityRouterActive" as const,
  },
  {
    id: 6,
    title: "Probar ciudades",
    icon: PlayCircle,
    key: "tested" as const,
  },
];

export default function OnboardingPage() {
  return (
    <React.Suspense fallback={null}>
      <OnboardingInner />
    </React.Suspense>
  );
}

function OnboardingInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useToast();
  const store = useUserStore((s) => s.store);
  const user = useUserStore((s) => s.user);
  const planId = useUserStore((s) => s.planId);
  const onboarding = useUserStore((s) => s.onboarding);
  const selectPlan = useUserStore((s) => s.selectPlan);
  const connectShopify = useUserStore((s) => s.connectShopify);
  const setOnboardingStep = useUserStore((s) => s.setOnboardingStep);

  const initialStep = Number(searchParams?.get("step")) || 1;
  const [step, setStep] = React.useState(
    initialStep > 0 && initialStep <= STEPS.length ? initialStep : 1,
  );

  function next() {
    const current = STEPS[step - 1];
    if (current) setOnboardingStep(current.key, true);
    if (step < STEPS.length) setStep((s) => s + 1);
    else {
      toast.success("Onboarding completado");
      router.push("/dashboard");
    }
  }
  function prev() {
    if (step > 1) setStep((s) => s - 1);
  }

  const pct = Math.round(((step - 1) / (STEPS.length - 1)) * 100);

  return (
    <div>
      <PageHeader
        title="Configura tu Sendura Checkout"
        description={
          user
            ? `Hola ${user.name.split(" ")[0]}, completa estos 6 pasos para dejar tu operación lista.`
            : "Sigue estos 6 pasos para dejar tu operación lista."
        }
        badge={
          <Badge tone="blue" withDot className="ml-2">
            Onboarding
          </Badge>
        }
      />

      {/* Progress */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center gap-3">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const completed = onboarding[s.key];
            const active = step === s.id;
            return (
              <React.Fragment key={s.id}>
                <button
                  onClick={() => setStep(s.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-all",
                    completed
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : active
                        ? "border-sendura-blue bg-blue-50/60 text-sendura-blue ring-2 ring-sendura-blue/15"
                        : "border-slate-200 bg-white text-slate-500 hover:border-slate-300",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                      completed
                        ? "bg-emerald-500 text-white"
                        : active
                          ? "bg-sendura-blue text-white"
                          : "bg-slate-200 text-slate-600",
                    )}
                  >
                    {completed ? <Check className="h-3 w-3" /> : s.id}
                  </span>
                  <Icon className="h-3.5 w-3.5" />
                  {s.title}
                </button>
                {i < STEPS.length - 1 && (
                  <span className="hidden h-px w-4 bg-slate-200 md:inline-block" />
                )}
              </React.Fragment>
            );
          })}
        </div>
        <div className="mt-4">
          <div className="h-1.5 w-full rounded-full bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.5 }}
              className="h-full rounded-full bg-gradient-to-r from-sendura-blue to-sendura-cyan"
            />
          </div>
          <div className="mt-1.5 text-xs text-slate-500">
            Paso {step} de {STEPS.length} · {pct}% completado
          </div>
        </div>
      </div>

      {/* Step content */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card lg:col-span-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {step === 1 && <StepCrearTienda />}
              {step === 2 && (
                <StepPlan
                  selectedId={planId}
                  onSelect={(id) => {
                    selectPlan(id);
                    toast.success("Plan seleccionado");
                  }}
                />
              )}
              {step === 3 && (
                <StepShopify
                  connected={!!onboarding.shopifyConnected}
                  storeName={store?.name}
                  onConnect={() => {
                    connectShopify(
                      store
                        ? `${store.name
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")}.myshopify.com`
                        : undefined,
                    );
                    toast.success("Shopify conectado");
                  }}
                />
              )}
              {step === 4 && <StepCobertura />}
              {step === 5 && <StepBoton />}
              {step === 6 && <StepProbar />}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
            <Button
              variant="ghost"
              onClick={prev}
              disabled={step === 1}
            >
              <ArrowLeft className="h-4 w-4" />
              Atrás
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={next}>
                Omitir por ahora
              </Button>
              <Button variant="primary" onClick={next}>
                {step === 3 ? "Conectar Shopify" : "Continuar"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <h4 className="text-sm font-semibold text-sendura-ink">
            Cómo funciona
          </h4>
          <p className="mt-1 text-xs text-slate-500">
            Sendura Checkout decide la mejor ruta para cada pedido.
          </p>
          <div className="mt-4">
            <FlowDiagram variant="light" />
          </div>
          <Link
            href="/dashboard"
            className="mt-4 inline-flex text-xs font-semibold text-sendura-blue hover:underline"
          >
            Ir al dashboard →
          </Link>
        </aside>
      </div>
    </div>
  );
}

function StepCrearTienda() {
  const store = useUserStore((s) => s.store);
  const user = useUserStore((s) => s.user);
  return (
    <div>
      <h3 className="text-lg font-semibold text-sendura-ink">
        Tu tienda en Sendura
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        Estos datos vienen de tu registro. Puedes ajustarlos cuando quieras.
      </p>
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Input
          label="Nombre de la tienda"
          defaultValue={store?.name ?? ""}
          placeholder="Ej. Tu marca"
        />
        <Input
          label="Email del administrador"
          defaultValue={user?.email ?? ""}
          placeholder="tu@correo.com"
        />
        <Input
          label="Teléfono de contacto"
          defaultValue={user?.phone ?? ""}
          placeholder="+57 300 000 0000"
        />
        <Input label="País" defaultValue="Colombia" />
      </div>
    </div>
  );
}

function StepPlan({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (id: "starter" | "growth" | "pro" | "enterprise") => void;
}) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-sendura-ink">Elige tu plan</h3>
      <p className="mt-1 text-sm text-slate-500">
        Puedes cambiar de plan cuando quieras.
      </p>
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
        {PRICING_PLANS.slice(0, 3).map((p) => (
          <button
            key={p.id}
            onClick={() => onSelect(p.id as any)}
            className={cn(
              "rounded-xl border p-4 text-left transition-all",
              selectedId === p.id
                ? "border-sendura-blue bg-blue-50/60 ring-2 ring-sendura-blue/15"
                : "border-slate-200 bg-white hover:border-slate-300",
            )}
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-sendura-ink">
                {p.name}
              </div>
              {selectedId === p.id && (
                <CheckCircle2 className="h-4 w-4 text-sendura-blue" />
              )}
            </div>
            <div className="mt-1 text-xs text-slate-500">{p.orders}</div>
            <div className="mt-3 text-base font-bold text-sendura-ink">
              {p.price}
              <span className="text-xs font-medium text-slate-500">
                {p.period}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepShopify({
  connected,
  storeName,
  onConnect,
}: {
  connected: boolean;
  storeName?: string;
  onConnect: () => void;
}) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-sendura-ink">
        Conectar Shopify
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        Instala la app desde el App Store de Shopify.
      </p>
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/50 p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
            <ShoppingBag className="h-5 w-5 text-emerald-600" />
          </span>
          <div>
            <div className="text-sm font-semibold text-sendura-ink">
              {storeName
                ? `${storeName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.myshopify.com`
                : "tu-tienda.myshopify.com"}
            </div>
            <div className="text-xs text-slate-500">
              {connected
                ? "Conectado con Sendura."
                : "Aún no instalada. Conéctala para activar el botón inteligente."}
            </div>
          </div>
          <Badge
            tone={connected ? "green" : "amber"}
            withDot={connected}
            className="ml-auto"
          >
            {connected ? "Conectado" : "Pendiente"}
          </Badge>
        </div>
        {!connected && (
          <div className="mt-4 flex justify-end">
            <Button variant="primary" onClick={onConnect}>
              Conectar Shopify
            </Button>
          </div>
        )}
      </div>
      <ul className="mt-4 space-y-2 text-sm text-slate-600">
        {[
          "Tu tienda Shopify sigue funcionando igual",
          "Instalamos la app sin tocar tu tema",
          "Sendura solo gestiona el botón Finalizar compra",
        ].map((it) => (
          <li key={it} className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

function StepCobertura() {
  const coverageCities = useUserStore((s) => s.coverageCities);
  return (
    <div>
      <h3 className="text-lg font-semibold text-sendura-ink">
        Configurar cobertura local
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        Define qué ciudades atiende Sendura. El resto irá a Shopify Checkout.
      </p>
      {coverageCities.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50/40 p-6 text-center">
          <MapPin className="mx-auto h-6 w-6 text-slate-400" />
          <p className="mt-2 text-sm font-semibold text-sendura-ink">
            Aún no tienes ciudades configuradas
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Agrega Bogotá, Medellín, Soacha y otras para activar Sendura Local.
          </p>
          <Link href="/dashboard/cobertura" className="mt-4 inline-flex">
            <Button variant="primary">Configurar cobertura</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-2 md:grid-cols-2">
          {coverageCities.map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-sendura-ink">
                    {c.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {c.department}
                  </div>
                </div>
              </div>
              <Badge tone="green" withDot>
                Activa
              </Badge>
            </div>
          ))}
        </div>
      )}
      <Link
        href="/dashboard/cobertura"
        className="mt-4 inline-flex text-sm font-semibold text-sendura-blue hover:underline"
      >
        Personalizar cobertura →
      </Link>
    </div>
  );
}

function StepBoton() {
  const setCityRouterActive = useUserStore((s) => s.setCityRouterActive);
  const active = useUserStore((s) => s.cityRouterActive);
  const toast = useToast();
  return (
    <div>
      <h3 className="text-lg font-semibold text-sendura-ink">
        Activar “Finalizar compra” inteligente
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        Reemplaza el botón estándar de Shopify por el botón inteligente Sendura.
      </p>
      <div className="mt-5 rounded-xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-6">
        <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="text-xs text-slate-500">
            Carrito · Tu tienda
          </div>
          <div className="mt-1 flex items-center justify-between text-sm">
            <span>Tu producto</span>
            <span className="font-semibold">$89.000</span>
          </div>
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="mt-5 w-full rounded-xl bg-gradient-to-r from-sendura-blue to-sendura-cyan py-3 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(37,99,235,0.7)]"
          >
            Finalizar compra
          </motion.button>
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <Button
          variant={active ? "outline" : "primary"}
          onClick={() => {
            setCityRouterActive(true);
            toast.success("Botón Finalizar compra activado");
          }}
        >
          {active ? "Botón activo" : "Activar botón inteligente"}
        </Button>
      </div>
    </div>
  );
}

function StepProbar() {
  return (
    <div>
      <h3 className="text-lg font-semibold text-sendura-ink">
        Probar local y nacional
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        Haz una compra de prueba en una ciudad local y otra nacional.
      </p>
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        <Link
          href="/checkout/test-local"
          className="group rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 transition-all hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            <span className="text-sm font-semibold">Prueba local</span>
          </div>
          <p className="mt-1 text-xs text-emerald-700/80">
            Bogotá → Sendura Local · Crear pedido de prueba
          </p>
        </Link>
        <Link
          href="/checkout/test-nacional"
          className="group rounded-xl border border-violet-200 bg-violet-50/50 p-4 transition-all hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-2 text-violet-700">
            <CheckCircle2 className="h-4 w-4" />
            <span className="text-sm font-semibold">Prueba nacional</span>
          </div>
          <p className="mt-1 text-xs text-violet-700/80">
            Cali → Shopify Checkout · Verifica el flujo nacional
          </p>
        </Link>
      </div>
    </div>
  );
}
