"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  RefreshCw,
  ShieldCheck,
  Ban,
  Sparkles,
  MapPin,
  ShoppingBag,
  FileText,
  Link as LinkIcon,
  LayoutDashboard,
  Zap,
  Smartphone,
  PackageCheck,
  ArrowRight,
  Check,
  Store,
  CreditCard,
  PlayCircle,
  Rocket,
  Globe2,
  CircleDot,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-2xl",
        align === "center" ? "text-center" : "text-left",
      )}
    >
      {eyebrow && (
        <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sendura-cyan">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-white md:text-[40px] md:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-balance text-base text-white/60 md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

/* =========================================================================
   PROBLEMA — "Antes de Sendura Checkout"
   ========================================================================= */
export function ProblemSection() {
  const items = [
    {
      icon: <RefreshCw className="h-4 w-4" />,
      title: "Pedidos locales duplicados",
      desc: "El mismo pedido entra a Shopify y a tu operador logístico. Dos guías, dos costos, un dolor de cabeza.",
      tag: "Shopify + Mastershop",
    },
    {
      icon: <MapPin className="h-4 w-4" />,
      title: "Ciudades mal escritas",
      desc: "“Bogota”, “bogotá D.C.”, “Bogtá” — cada variante se enruta diferente y nadie atrapa el error a tiempo.",
      tag: "Errores de dirección",
    },
    {
      icon: <AlertTriangle className="h-4 w-4" />,
      title: "Trabajo manual de revisión",
      desc: "Tu equipo abre cada pedido para decidir si lo entrega Sendura o el operador nacional. Horas que no escalan.",
      tag: "Operación a mano",
    },
    {
      icon: <Ban className="h-4 w-4" />,
      title: "Pedidos locales en flujo nacional",
      desc: "Bogotá, Soacha o Medellín terminan facturados en Mastershop por error y se cancelan al validar cobertura.",
      tag: "Cancelaciones",
    },
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Antes de Sendura Checkout"
          title={
            <>
              Tu operación local{" "}
              <span className="text-gradient-sendura">se cae sola</span>
            </>
          }
          description="Hoy decides la ruta de cada pedido en una hoja de cálculo. Y aún así se te escapan pedidos locales por el flujo nacional."
        />

        {/* Visual de caos */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto mt-12 max-w-4xl"
        >
          <div className="relative overflow-hidden rounded-3xl border border-red-500/10 bg-gradient-to-br from-red-500/[0.04] via-white/[0.01] to-amber-500/[0.04] p-6 md:p-8">
            <div className="pointer-events-none absolute inset-0 bg-dot-dark opacity-30" />
            <div className="relative grid grid-cols-2 gap-3 md:grid-cols-5">
              {[
                { l: "Shopify", c: "blue" },
                { l: "Mastershop", c: "violet" },
                { l: "Tu equipo", c: "amber" },
                { l: "WhatsApp", c: "emerald" },
                { l: "Excel", c: "neutral" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-center"
                >
                  <div className="text-xs font-semibold text-white/85">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
            {/* Chaos lines */}
            <div className="relative mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
              {[
                "Pedido #8821 → duplicado",
                "Bogtá D.C. → ruta errada",
                "Cancelado en Mastershop",
                "Reasignado a mano",
                "Sin guía generada",
                "Cliente sin WhatsApp",
              ].map((t) => (
                <div
                  key={t}
                  className="flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-500/[0.05] px-3 py-2 text-xs text-red-200"
                >
                  <XCircle className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-all hover:border-white/20 hover:bg-white/[0.04]"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-300">
                  {it.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold text-white">
                      {it.title}
                    </h3>
                    <span className="hidden shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/45 md:inline-block">
                      {it.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                    {it.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SOLUCIÓN — "Después de Sendura Checkout"
   ========================================================================= */
export function SolutionSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Después de Sendura Checkout"
          title={
            <>
              Una sola lógica:{" "}
              <span className="text-gradient-sendura">local o nacional</span>
            </>
          }
          description="El City Router resuelve la ruta antes del pago. Lo local entra por Sendura. Lo demás continúa en Shopify."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="relative mx-auto mt-14 max-w-6xl"
        >
          {/* Step row */}
          <div className="mb-6 grid grid-cols-3 items-center gap-3 md:gap-6">
            <RouterPill
              icon={<Globe2 className="h-4 w-4" />}
              label="Cliente"
              sublabel="Carrito Shopify · WhatsApp · TikTok"
            />
            <div className="relative">
              <div className="h-px w-full bg-gradient-to-r from-white/0 via-white/25 to-white/0" />
              <motion.span
                aria-hidden
                initial={{ x: "-30%" }}
                animate={{ x: "120%" }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-0 top-1/2 inline-block h-1 w-16 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-sendura-cyan to-transparent blur-[2px]"
              />
              <div className="mt-2 text-center text-[10px] font-mono uppercase tracking-wider text-white/45">
                pregunta ciudad
              </div>
            </div>
            <RouterPill
              icon={<MapPin className="h-4 w-4" />}
              label="City Router"
              sublabel="Valida cobertura local"
              accent
            />
          </div>

          {/* Two routes */}
          <div className="grid gap-5 md:grid-cols-2">
            <RouteCard
              tone="cyan"
              eyebrow="Ruta local"
              cities="Bogotá · Soacha · Medellín · Envigado · Itagüí"
              title="Sendura Checkout"
              steps={[
                {
                  icon: <Sparkles className="h-3.5 w-3.5" />,
                  label: "Pedido creado por API en Sendura",
                },
                {
                  icon: <FileText className="h-3.5 w-3.5" />,
                  label: "Guía PDF generada automáticamente",
                },
                {
                  icon: <Smartphone className="h-3.5 w-3.5" />,
                  label: "WhatsApp con guía al cliente",
                },
              ]}
              cta="API Sendura"
            />
            <RouteCard
              tone="violet"
              eyebrow="Ruta nacional"
              cities="Cali · Barranquilla · Bucaramanga · resto de Colombia"
              title="Shopify Checkout"
              steps={[
                {
                  icon: <ShoppingBag className="h-3.5 w-3.5" />,
                  label: "Continúa al checkout normal de Shopify",
                },
                {
                  icon: <PackageCheck className="h-3.5 w-3.5" />,
                  label: "Sin tocar tu tema ni tus apps",
                },
                {
                  icon: <ShieldCheck className="h-3.5 w-3.5" />,
                  label: "Fallback automático si Sendura cae",
                },
              ]}
              cta="Flujo Shopify"
            />
          </div>

          {/* Bottom strip */}
          <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:grid-cols-4">
            {[
              { v: "0", l: "pedidos duplicados" },
              { v: "100%", l: "compatible con Shopify" },
              { v: "<60ms", l: "decisión de ruta" },
              { v: "99.98%", l: "uptime con fallback" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="text-lg font-bold text-white md:text-xl">
                  {s.v}
                </div>
                <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-white/45">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function RouterPill({
  icon,
  label,
  sublabel,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-3 text-center md:p-4",
        accent
          ? "border-cyan-400/30 bg-cyan-400/[0.04]"
          : "border-white/10 bg-white/[0.03]",
      )}
    >
      <span
        className={cn(
          "mx-auto inline-flex h-9 w-9 items-center justify-center rounded-xl",
          accent
            ? "bg-cyan-400/15 text-sendura-cyan"
            : "bg-white/[0.06] text-white/70",
        )}
      >
        {icon}
      </span>
      <div className="mt-2 text-sm font-semibold text-white">{label}</div>
      <div className="text-[11px] text-white/45">{sublabel}</div>
    </div>
  );
}

function RouteCard({
  tone,
  eyebrow,
  cities,
  title,
  steps,
  cta,
}: {
  tone: "cyan" | "violet";
  eyebrow: string;
  cities: string;
  title: string;
  steps: { icon: React.ReactNode; label: string }[];
  cta: string;
}) {
  const toneClass =
    tone === "cyan"
      ? {
          border: "border-cyan-400/25",
          bg: "bg-cyan-400/[0.04]",
          chip: "bg-cyan-400/15 text-cyan-200",
          glow: "shadow-[0_30px_60px_-30px_rgba(0,216,182,0.45)]",
          icon: "bg-cyan-400/15 text-sendura-cyan",
          line: "from-cyan-400/0 via-cyan-400/25 to-cyan-400/0",
        }
      : {
          border: "border-violet-400/25",
          bg: "bg-violet-500/[0.04]",
          chip: "bg-violet-400/15 text-violet-200",
          glow: "shadow-[0_30px_60px_-30px_rgba(124,58,237,0.45)]",
          icon: "bg-violet-400/15 text-violet-300",
          line: "from-violet-400/0 via-violet-400/25 to-violet-400/0",
        };
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border p-5 md:p-6",
        toneClass.border,
        toneClass.bg,
        toneClass.glow,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span
            className={cn(
              "inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
              toneClass.chip,
            )}
          >
            {eyebrow}
          </span>
          <h3 className="mt-2 text-xl font-bold text-white md:text-2xl">
            {title}
          </h3>
          <p className="mt-1 text-xs text-white/55">{cities}</p>
        </div>
        <span
          className={cn(
            "rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-white/55",
          )}
        >
          {cta}
        </span>
      </div>

      <div className={cn("my-5 h-px w-full bg-gradient-to-r", toneClass.line)} />

      <ol className="space-y-2.5">
        {steps.map((s, i) => (
          <li
            key={i}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
          >
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                toneClass.icon,
              )}
            >
              {s.icon}
            </span>
            <span className="text-sm text-white/85">{s.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* =========================================================================
   BENTO GRID — funciones
   ========================================================================= */
export function BentoSection() {
  return (
    <section id="features" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="La plataforma"
          title={
            <>
              Todo lo que necesitas para{" "}
              <span className="text-gradient-sendura">enrutar mejor</span>
            </>
          }
          description="Una sola plataforma para Shopify, WhatsApp, SellerChat, TikTok e Instagram."
        />

        {/* Bento sin row-spans para que cada card crezca con su contenido */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {/* Row 1: City Router (4) + App Shopify (2) */}
          <BentoCard
            className="lg:col-span-4"
            icon={<MapPin className="h-4 w-4" />}
            tone="cyan"
            eyebrow="01 · Routing"
            title="City Router"
            desc="Pregunta ciudad antes del checkout y decide la ruta correcta en menos de 60ms."
            big
            visual={<CityRouterVisual />}
          />
          <BentoCard
            className="lg:col-span-2"
            icon={<ShoppingBag className="h-4 w-4" />}
            tone="emerald"
            eyebrow="02 · Shopify"
            title="App Shopify"
            desc="Instala el botón inteligente sin rehacer tu tienda. App embed activable con un clic."
            chip="App embed"
          />

          {/* Row 2: Sendura API (2) + Checkout manual (2) + Guía WhatsApp (2) */}
          <BentoCard
            className="lg:col-span-2"
            icon={<Sparkles className="h-4 w-4" />}
            tone="blue"
            eyebrow="03 · API"
            title="Sendura API"
            desc="Los pedidos locales entran directo a la app de Sendura con guía generada."
            chip="POST /api/v1/orders"
          />
          <BentoCard
            className="lg:col-span-2"
            icon={<LinkIcon className="h-4 w-4" />}
            tone="blue"
            eyebrow="04 · Multi-canal"
            title="Checkout manual"
            desc="Genera links para WhatsApp, SellerChat, TikTok e Instagram."
            visual={<ChannelsVisual />}
          />
          <BentoCard
            className="lg:col-span-2"
            icon={<Smartphone className="h-4 w-4" />}
            tone="emerald"
            eyebrow="05 · WhatsApp"
            title="Guía PDF por WhatsApp"
            desc="Cuando la API devuelva el PDF de la guía, lo enviamos al cliente."
            visual={<WhatsappVisual />}
          />

          {/* Row 3: Control plan (2) + Dashboard (2) + Anti-duplicados (2) */}
          <BentoCard
            className="lg:col-span-2"
            icon={<PackageCheck className="h-4 w-4" />}
            tone="amber"
            eyebrow="06 · Membresía"
            title="Control por plan"
            desc="Mide pedidos mensuales y escala tu membresía según volumen."
            chip="Starter → Pro"
          />
          <BentoCard
            className="lg:col-span-2"
            icon={<LayoutDashboard className="h-4 w-4" />}
            tone="cyan"
            eyebrow="07 · Dashboard"
            title="Dashboard operativo"
            desc="Visualiza rutas, pedidos, guías, uso del plan y errores en un solo panel."
            chip="Real-time"
          />
          <BentoCard
            className="lg:col-span-2"
            icon={<ShieldCheck className="h-4 w-4" />}
            tone="violet"
            eyebrow="08 · Integridad"
            title="Anti-duplicados"
            desc="Evita que pedidos locales entren al flujo nacional por error."
            chip="0 duplicados"
          />
        </div>
      </div>
    </section>
  );
}

function BentoCard({
  icon,
  eyebrow,
  title,
  desc,
  chip,
  visual,
  className,
  big,
  tone = "blue",
}: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  desc: string;
  chip?: string;
  visual?: React.ReactNode;
  className?: string;
  big?: boolean;
  tone?: "blue" | "cyan" | "emerald" | "violet" | "amber";
}) {
  const toneMap: Record<string, { icon: string; line: string; glow: string }> = {
    blue: {
      icon: "bg-sendura-blue/15 text-sendura-blue",
      line: "from-sendura-blue/0 via-sendura-blue/30 to-sendura-blue/0",
      glow: "hover:shadow-[0_30px_60px_-30px_rgba(37,99,235,0.45)]",
    },
    cyan: {
      icon: "bg-cyan-400/15 text-sendura-cyan",
      line: "from-cyan-400/0 via-cyan-400/30 to-cyan-400/0",
      glow: "hover:shadow-[0_30px_60px_-30px_rgba(0,216,182,0.45)]",
    },
    emerald: {
      icon: "bg-emerald-400/15 text-emerald-300",
      line: "from-emerald-400/0 via-emerald-400/30 to-emerald-400/0",
      glow: "hover:shadow-[0_30px_60px_-30px_rgba(16,185,129,0.45)]",
    },
    violet: {
      icon: "bg-violet-400/15 text-violet-300",
      line: "from-violet-400/0 via-violet-400/30 to-violet-400/0",
      glow: "hover:shadow-[0_30px_60px_-30px_rgba(124,58,237,0.45)]",
    },
    amber: {
      icon: "bg-amber-400/15 text-amber-300",
      line: "from-amber-400/0 via-amber-400/30 to-amber-400/0",
      glow: "hover:shadow-[0_30px_60px_-30px_rgba(245,158,11,0.45)]",
    },
  };
  const t = toneMap[tone];
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-6 transition-all hover:-translate-y-0.5 hover:border-white/20",
        t.glow,
        big ? "min-h-[300px]" : "min-h-[220px]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-xl",
            t.icon,
          )}
        >
          {icon}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-white/35">
          {eyebrow}
        </span>
      </div>
      <h3
        className={cn(
          "mt-4 font-semibold leading-tight text-white",
          big ? "text-2xl md:text-3xl" : "text-lg",
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "mt-2 leading-relaxed text-white/60",
          big ? "max-w-md text-base" : "text-sm",
        )}
      >
        {desc}
      </p>
      {chip && (
        <span className="mt-3 inline-flex w-fit items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-white/60">
          {chip}
        </span>
      )}
      {visual && <div className="relative mt-5 pt-1">{visual}</div>}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r opacity-0 transition-opacity group-hover:opacity-100",
          t.line,
        )}
      />
    </motion.div>
  );
}

function CityRouterVisual() {
  return (
    <div className="relative w-full rounded-2xl border border-white/[0.08] bg-[#0a1a30]/70 p-4">
      <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-white/40">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
        routing decisions
      </div>
      <ul className="mt-3 space-y-1.5">
        {[
          { c: "Bogotá DC", r: "sendura", lat: "32ms" },
          { c: "Soacha", r: "sendura", lat: "41ms" },
          { c: "Medellín", r: "sendura", lat: "28ms" },
          { c: "Cali", r: "shopify", lat: "54ms" },
          { c: "Barranquilla", r: "shopify", lat: "47ms" },
        ].map((row) => (
          <li
            key={row.c}
            className="grid grid-cols-[1fr_auto_auto] items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-1.5 text-xs"
          >
            <span className="flex items-center gap-1.5 text-white/75">
              <MapPin className="h-3 w-3 text-white/40" />
              {row.c}
            </span>
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                row.r === "sendura"
                  ? "bg-cyan-400/15 text-cyan-200"
                  : "bg-violet-400/15 text-violet-200",
              )}
            >
              {row.r}
            </span>
            <span className="font-mono text-[10px] text-white/40">
              {row.lat}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ChannelsVisual() {
  return (
    <div className="grid grid-cols-2 gap-1.5">
      {[
        "WhatsApp",
        "SellerChat",
        "TikTok",
        "Instagram",
        "Facebook",
        "Otro",
      ].map((l) => (
        <div
          key={l}
          className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-center text-[11px] font-medium text-white/75"
        >
          {l}
        </div>
      ))}
    </div>
  );
}

function WhatsappVisual() {
  return (
    <div className="relative rounded-2xl border border-emerald-400/15 bg-emerald-500/[0.04] p-3">
      <div className="flex items-center gap-2 text-[11px] text-emerald-200">
        <Smartphone className="h-3.5 w-3.5" />
        Mensaje · Cliente
      </div>
      <div className="mt-2 rounded-lg bg-white/[0.04] p-2 text-[11px] text-white/75">
        Hola María, tu guía SND-2026-08821 está lista.{" "}
        <span className="text-emerald-300">Ver PDF →</span>
      </div>
    </div>
  );
}

/* =========================================================================
   CÓMO FUNCIONA — timeline interactivo
   ========================================================================= */
export function HowItWorksSection() {
  const [hover, setHover] = React.useState<number | null>(null);
  const steps = [
    {
      n: 1,
      title: "La tienda se registra",
      desc: "Crea tu cuenta de Sendura Checkout.",
      icon: Store,
    },
    {
      n: 2,
      title: "Compra o activa membresía",
      desc: "Elige Starter, Growth o Pro según volumen.",
      icon: CreditCard,
    },
    {
      n: 3,
      title: "Instala la app Shopify",
      desc: "Conecta tu tienda con un clic. Sin código.",
      icon: ShoppingBag,
    },
    {
      n: 4,
      title: "Activa “Finalizar compra”",
      desc: "Reemplaza el botón estándar de Shopify.",
      icon: Sparkles,
    },
    {
      n: 5,
      title: "Configura cobertura",
      desc: "Define qué ciudades atiende Sendura.",
      icon: MapPin,
    },
    {
      n: 6,
      title: "Empieza a enrutar pedidos",
      desc: "El City Router decide local vs nacional.",
      icon: Zap,
    },
  ];
  return (
    <section id="how" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Cómo funciona"
          title={
            <>
              De 0 a operación inteligente en{" "}
              <span className="text-gradient-sendura">6 pasos</span>
            </>
          }
          description="Sin tocar código. Sin reemplazar Shopify. Sin romper lo que ya funciona."
        />

        <div className="relative mt-14">
          {/* Connecting line */}
          <div className="pointer-events-none absolute left-0 right-0 top-[34px] hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />

          <ol className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const isHover = hover === i;
              return (
                <motion.li
                  key={s.n}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  className="relative"
                >
                  <div className="relative z-10 mx-auto mb-3 flex h-[68px] w-[68px] items-center justify-center">
                    <motion.span
                      animate={{
                        scale: isHover ? 1.05 : 1,
                        boxShadow: isHover
                          ? "0 0 0 6px rgba(37,99,235,0.18)"
                          : "0 0 0 0px rgba(37,99,235,0)",
                      }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0 rounded-2xl border border-white/10 bg-[#0a1a30]"
                    />
                    <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sendura-blue to-sendura-cyan text-white shadow-[0_6px_18px_-6px_rgba(0,216,182,0.6)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="absolute -right-1 -top-1 z-10 inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-[#06111F] text-[10px] font-bold text-white/80">
                      {s.n}
                    </span>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-center transition-colors hover:border-white/20 hover:bg-white/[0.05]">
                    <div className="text-sm font-semibold text-white">
                      {s.title}
                    </div>
                    <p className="mt-1 text-xs text-white/55">{s.desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   EJEMPLO REAL — A vs B
   ========================================================================= */
export function RealExampleSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Ejemplo real"
          title={
            <>
              Dos clientes, dos rutas,{" "}
              <span className="text-gradient-sendura">cero decisiones manuales</span>
            </>
          }
          description="Así se ve la decisión del City Router para dos pedidos reales en la misma tienda."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          <ExampleCard
            tone="cyan"
            label="Ejemplo A"
            city="Bogotá"
            dept="Bogotá, D.C."
            route="Sendura Local"
            checkout="Sendura Checkout"
            destination="API Sendura"
            extra="Guía PDF + WhatsApp"
          />
          <ExampleCard
            tone="violet"
            label="Ejemplo B"
            city="Cali"
            dept="Valle del Cauca"
            route="Shopify Nacional"
            checkout="Shopify"
            destination="Flujo nacional"
            extra="Sin tocar tu tema"
          />
        </div>
      </div>
    </section>
  );
}

function ExampleCard({
  tone,
  label,
  city,
  dept,
  route,
  checkout,
  destination,
  extra,
}: {
  tone: "cyan" | "violet";
  label: string;
  city: string;
  dept: string;
  route: string;
  checkout: string;
  destination: string;
  extra: string;
}) {
  const toneClass =
    tone === "cyan"
      ? {
          border: "border-cyan-400/25",
          chip: "bg-cyan-400/15 text-cyan-200",
          accent: "text-sendura-cyan",
          line: "from-cyan-400/0 via-cyan-400/25 to-cyan-400/0",
        }
      : {
          border: "border-violet-400/25",
          chip: "bg-violet-400/15 text-violet-200",
          accent: "text-violet-300",
          line: "from-violet-400/0 via-violet-400/25 to-violet-400/0",
        };
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "relative overflow-hidden rounded-3xl border bg-white/[0.025] p-6 md:p-7",
        toneClass.border,
      )}
    >
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
            toneClass.chip,
          )}
        >
          {label}
        </span>
        <span className="font-mono text-[10px] text-white/40">
          route-decision.log
        </span>
      </div>

      <div className="mt-5">
        <div className="text-xs uppercase tracking-wider text-white/40">
          Cliente selecciona
        </div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-white md:text-3xl">
            {city}
          </span>
          <span className="text-sm text-white/45">{dept}</span>
        </div>
      </div>

      <div className={cn("my-5 h-px w-full bg-gradient-to-r", toneClass.line)} />

      <dl className="grid grid-cols-1 gap-2 text-sm">
        <ResultRow label="Ruta" value={route} valueClass={toneClass.accent} />
        <ResultRow label="Checkout" value={checkout} />
        <ResultRow label="Destino" value={destination} mono />
        <ResultRow label="Extras" value={extra} />
      </dl>
    </motion.div>
  );
}

function ResultRow({
  label,
  value,
  valueClass,
  mono,
}: {
  label: string;
  value: string;
  valueClass?: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-2">
      <dt className="text-[11px] font-medium uppercase tracking-wider text-white/45">
        {label}
      </dt>
      <dd
        className={cn(
          "text-sm font-semibold text-white",
          valueClass,
          mono && "font-mono text-xs",
        )}
      >
        {value}
      </dd>
    </div>
  );
}

/* =========================================================================
   PRICING TEASER
   ========================================================================= */
export function PricingTeaser() {
  const plans = [
    {
      name: "Starter",
      ideal: "Para tiendas iniciando con Sendura.",
      price: "$199.000",
      orders: "Hasta 500 pedidos / mes",
      exceso: "$600 por pedido adicional",
      features: ["App Shopify", "City Router básico", "Links manuales", "Soporte por email"],
    },
    {
      name: "Growth",
      ideal: "Para tiendas en crecimiento.",
      price: "$549.000",
      orders: "Hasta 2.500 pedidos / mes",
      exceso: "$520 por pedido adicional",
      features: [
        "Todo lo de Starter",
        "City Router avanzado",
        "Reportes y analítica",
        "Soporte prioritario",
      ],
      highlight: true,
    },
    {
      name: "Pro",
      ideal: "Alto volumen y multi-canal.",
      price: "$1.490.000",
      orders: "Hasta 10.000 pedidos / mes",
      exceso: "$440 por pedido adicional",
      features: [
        "Todo lo de Growth",
        "Webhooks personalizados",
        "Account Manager",
        "Soporte 24/7",
      ],
    },
  ];
  return (
    <section id="pricing" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Precios"
          title={
            <>
              Paga por lo que <span className="text-gradient-sendura">envías</span>
            </>
          }
          description="Planes simples por volumen de pedidos. Cambia de plan cuando quieras."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45 }}
              className={cn(
                "relative flex flex-col overflow-hidden rounded-3xl border p-6 md:p-7",
                p.highlight
                  ? "border-sendura-blue/30 bg-gradient-to-b from-sendura-blue/[0.08] via-white/[0.01] to-transparent shadow-[0_40px_80px_-30px_rgba(37,99,235,0.55)]"
                  : "border-white/10 bg-white/[0.025]",
              )}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-6 inline-flex items-center rounded-full bg-gradient-to-r from-sendura-blue to-sendura-cyan px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-[0_8px_24px_-8px_rgba(0,216,182,0.6)]">
                  Recomendado
                </span>
              )}
              <h3 className="text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-white/55">{p.ideal}</p>
              <div className="mt-4 flex items-end gap-1.5">
                <span className="text-4xl font-bold tracking-tight text-white">
                  {p.price}
                </span>
                <span className="pb-2 text-sm text-white/45">/mes</span>
              </div>
              <div className="mt-3 space-y-1 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs text-white/70">
                <div>{p.orders}</div>
                <div className="text-white/45">Exceso · {p.exceso}</div>
              </div>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-white/75">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sendura-cyan" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/registro" className="mt-6 block">
                <Button
                  variant={p.highlight ? "gradient" : "landing"}
                  className="w-full"
                >
                  Empezar con {p.name}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href="/precios">
            <Button variant="ghost" className="text-white hover:bg-white/5">
              Comparar todos los planes
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   FINAL CTA + FOOTER
   ========================================================================= */
export function FinalCTA() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a1a30] via-[#0a1a30] to-[#062017] p-10 text-center md:p-16"
        >
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sendura-blue/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-sendura-cyan/25 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-dot-dark opacity-30" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/80">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Listo para producción
            </div>
            <h2 className="mt-5 text-balance text-3xl font-bold text-white md:text-5xl md:leading-[1.05]">
              Local a Sendura.{" "}
              <span className="text-gradient-sendura">Nacional a Shopify.</span>{" "}
              Sin duplicados.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-balance text-base text-white/65 md:text-lg">
              Tu tienda sigue en Shopify. Sendura solo decide el checkout
              correcto antes de que el pedido se convierta en un problema.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#06111F] py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div>
          <div className="text-sm font-semibold text-white">
            Sendura <span className="text-sendura-cyan">Checkout</span>
          </div>
          <p className="mt-2 max-w-xs text-xs text-white/45">
            El checkout inteligente que decide entre Sendura y Shopify antes del
            pago.
          </p>
          <div className="mt-4 text-xs text-white/35">
            © {new Date().getFullYear()} Sendura · Hecho en Colombia
          </div>
        </div>
        <FooterCol
          title="Producto"
          links={[
            { l: "Funciones", h: "#features" },
            { l: "Cómo funciona", h: "#how" },
            { l: "Precios", h: "/precios" },
            { l: "FAQ", h: "#faq" },
          ]}
        />
        <FooterCol
          title="Empresa"
          links={[
            { l: "Solicitar demo", h: "/registro" },
            { l: "Ingresar", h: "/login" },
            { l: "Contacto", h: "#" },
          ]}
        />
        <FooterCol
          title="Legal"
          links={[
            { l: "Términos", h: "#" },
            { l: "Privacidad", h: "#" },
            { l: "Seguridad", h: "#" },
          ]}
        />
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { l: string; h: string }[];
}) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-white/45">
        {title}
      </div>
      <ul className="mt-3 space-y-1.5 text-sm">
        {links.map((l) => (
          <li key={l.l}>
            <Link
              href={l.h}
              className="text-white/65 hover:text-white"
            >
              {l.l}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
