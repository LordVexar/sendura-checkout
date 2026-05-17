"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Sparkles,
  Store,
  MapPin,
  ArrowRight,
  ShoppingBag,
  Zap,
  Globe2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ROTATING_CITIES: {
  city: string;
  dept: string;
  route: "sendura" | "shopify";
}[] = [
  { city: "Bogotá", dept: "Bogotá, D.C.", route: "sendura" },
  { city: "Soacha", dept: "Cundinamarca", route: "sendura" },
  { city: "Medellín", dept: "Antioquia", route: "sendura" },
  { city: "Envigado", dept: "Antioquia", route: "sendura" },
  { city: "Cali", dept: "Valle del Cauca", route: "shopify" },
  { city: "Barranquilla", dept: "Atlántico", route: "shopify" },
  { city: "Bucaramanga", dept: "Santander", route: "shopify" },
];

export function LandingHero() {
  const [activeIdx, setActiveIdx] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % ROTATING_CITIES.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  const active = ROTATING_CITIES[activeIdx];

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-12 md:pt-16">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dot-dark opacity-50" />
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-[480px] w-[480px] rounded-full bg-sendura-blue/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 -z-10 h-[480px] w-[480px] rounded-full bg-sendura-cyan/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/80 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sendura-cyan opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sendura-cyan" />
            </span>
            Nuevo · City Router inteligente para Shopify
          </div>
          <h1 className="mt-6 text-balance text-[40px] font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
            El checkout inteligente que decide si tu pedido va a{" "}
            <span className="text-gradient-sendura">Sendura</span> o{" "}
            <span className="text-gradient-sendura">Shopify</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-base text-white/65 md:text-lg">
            Pregunta ciudad antes de pagar, valida cobertura y enruta
            automáticamente Bogotá, Soacha, Medellín y alrededores a Sendura. El
            resto continúa por Shopify.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/registro">
              <Button variant="gradient" size="xl">
                Empezar ahora
              </Button>
            </Link>
            <Link href="/registro">
              <Button variant="landing" size="xl">
                Solicitar demo
              </Button>
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Instalación en 5 minutos
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Sin duplicados de pedidos
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Funciona con WhatsApp y TikTok
            </span>
          </div>
        </motion.div>

        <RoutingConsole active={active} />

        {/* Live chips */}
        <div className="relative mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2">
          {ROTATING_CITIES.map((c, i) => {
            const isActive = i === activeIdx;
            return (
              <motion.span
                key={c.city}
                animate={{
                  scale: isActive ? 1.05 : 1,
                  opacity: isActive ? 1 : 0.55,
                }}
                transition={{ duration: 0.4 }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur",
                  c.route === "sendura"
                    ? "border-cyan-400/30 bg-cyan-400/[0.06] text-cyan-200"
                    : "border-violet-400/30 bg-violet-400/[0.06] text-violet-200",
                  isActive && "shadow-[0_0_24px_-4px_rgba(0,216,182,0.35)]",
                )}
              >
                <MapPin className="h-3 w-3" />
                {c.city} →{" "}
                {c.route === "sendura" ? "Sendura" : "Shopify"}
              </motion.span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function RoutingConsole({
  active,
}: {
  active: { city: string; dept: string; route: "sendura" | "shopify" };
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="relative mx-auto mt-14 max-w-5xl"
    >
      <div className="pointer-events-none absolute -inset-x-12 -bottom-12 -z-10 h-40 bg-gradient-to-t from-sendura-blue/30 via-sendura-blue/10 to-transparent blur-3xl" />

      <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#0b1a30] via-[#06111F] to-[#04101e] shadow-[0_60px_120px_-30px_rgba(37,99,235,0.35)]">
        {/* Console header */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </span>
            <span className="ml-2 font-mono text-[11px] text-white/40">
              sendura.checkout · routing engine
            </span>
          </div>
          <div className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 md:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-[10px] font-medium uppercase tracking-wider text-white/60">
              live
            </span>
          </div>
        </div>

        <div className="relative grid grid-cols-1 gap-5 p-5 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-3 md:p-6">
          {/* Node 1 — Store */}
          <ConsoleNode
            icon={<Store className="h-4 w-4" />}
            color="blue"
            label="Tienda Shopify"
            sublabel="Botón inteligente activo"
            chips={["app embed", "smart checkout"]}
          />
          <Connector />

          {/* Node 2 — City Router */}
          <ConsoleNode
            icon={<MapPin className="h-4 w-4" />}
            color="cyan"
            label="City Router"
            sublabel={
              <AnimatePresence mode="wait">
                <motion.span
                  key={active.city}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="block"
                >
                  Detectado:{" "}
                  <span className="font-semibold text-white">{active.city}</span>
                  <span className="text-white/40">, {active.dept}</span>
                </motion.span>
              </AnimatePresence>
            }
            chips={["valida cobertura", "<60ms"]}
            highlighted
          />
          <Connector branching />

          {/* Decision */}
          <div className="grid gap-3">
            <DecisionRow
              active={active.route === "sendura"}
              positive
              icon={<Sparkles className="h-4 w-4" />}
              title="Sendura Checkout"
              detail="API Sendura · guía PDF · WhatsApp"
            />
            <DecisionRow
              active={active.route === "shopify"}
              icon={<ShoppingBag className="h-4 w-4" />}
              title="Shopify Checkout"
              detail="Flujo nacional · sin tocar tu tienda"
            />
          </div>
        </div>

        {/* Console footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] bg-white/[0.02] px-5 py-3 font-mono text-[10px] text-white/45">
          <span>
            <span className="text-emerald-400">●</span> routing decision · ruta{" "}
            <span className="text-white/80">
              {active.route === "sendura" ? "sendura-local" : "shopify-nacional"}
            </span>
          </span>
          <span>
            <span className="text-cyan-400">●</span> 99.98% uptime · fallback
            shopify activo
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function ConsoleNode({
  icon,
  color,
  label,
  sublabel,
  chips,
  highlighted,
}: {
  icon: React.ReactNode;
  color: "blue" | "cyan";
  label: string;
  sublabel: React.ReactNode;
  chips?: string[];
  highlighted?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col gap-2 rounded-2xl border p-3.5 transition-all md:gap-3 md:p-4",
        highlighted
          ? "border-cyan-400/30 bg-cyan-400/[0.04]"
          : "border-white/10 bg-white/[0.025]",
      )}
    >
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-xl",
            color === "blue"
              ? "bg-sendura-blue/15 text-sendura-blue"
              : "bg-cyan-400/15 text-sendura-cyan",
          )}
        >
          {icon}
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
          {label}
        </span>
      </div>
      <div className="text-sm text-white/85">{sublabel}</div>
      {chips && (
        <div className="flex flex-wrap gap-1.5">
          {chips.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-white/55"
            >
              {c}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function Connector({ branching }: { branching?: boolean }) {
  return (
    <div className="hidden items-center justify-center md:flex">
      <div className="relative h-px w-full bg-gradient-to-r from-white/0 via-white/20 to-white/0">
        <motion.span
          aria-hidden
          initial={{ x: "-40%" }}
          animate={{ x: "180%" }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[3px] inline-block h-1.5 w-12 rounded-full bg-gradient-to-r from-transparent via-sendura-cyan to-transparent blur-[2px]"
        />
        {branching && (
          <span className="absolute right-0 top-1/2 inline-flex h-2 w-2 -translate-y-1/2 items-center justify-center">
            <ArrowRight className="h-3 w-3 text-white/30" />
          </span>
        )}
      </div>
    </div>
  );
}

function DecisionRow({
  active,
  positive,
  icon,
  title,
  detail,
}: {
  active: boolean;
  positive?: boolean;
  icon: React.ReactNode;
  title: string;
  detail: string;
}) {
  return (
    <motion.div
      animate={{
        opacity: active ? 1 : 0.45,
        scale: active ? 1 : 0.98,
      }}
      transition={{ duration: 0.3 }}
      className={cn(
        "relative flex items-center gap-3 rounded-2xl border px-3.5 py-3 transition-colors",
        active && positive && "border-emerald-400/35 bg-emerald-500/[0.06]",
        active && !positive && "border-violet-400/35 bg-violet-500/[0.06]",
        !active && "border-white/10 bg-white/[0.02]",
      )}
    >
      {active && (
        <motion.span
          layoutId="decision-ping"
          className={cn(
            "absolute -inset-0.5 rounded-2xl",
            positive ? "bg-emerald-500/[0.05]" : "bg-violet-500/[0.05]",
          )}
        />
      )}
      <span
        className={cn(
          "relative flex h-9 w-9 items-center justify-center rounded-xl",
          positive ? "bg-emerald-500/15 text-emerald-300" : "bg-violet-500/15 text-violet-300",
        )}
      >
        {icon}
      </span>
      <div className="relative min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-white">{title}</span>
          {active && (
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider",
                positive
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-violet-500/20 text-violet-200",
              )}
            >
              activa
            </span>
          )}
        </div>
        <div className="truncate text-[11px] text-white/50">{detail}</div>
      </div>
    </motion.div>
  );
}
