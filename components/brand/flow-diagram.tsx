"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Store, MapPin, ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RouteType } from "@/lib/mock-data";

interface FlowDiagramProps {
  highlighted?: RouteType | null;
  variant?: "dark" | "light";
  className?: string;
}

export function FlowDiagram({
  highlighted = null,
  variant = "dark",
  className,
}: FlowDiagramProps) {
  const dark = variant === "dark";
  const senduraActive = highlighted === "sendura-local";
  const shopifyActive = highlighted === "shopify-nacional";

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-3xl p-6 md:p-8",
        dark
          ? "border border-white/10 bg-gradient-to-br from-[#0a1a30] via-[#06111F] to-[#04101e]"
          : "border border-slate-200 bg-white shadow-card",
        className,
      )}
    >
      {dark && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-dot-dark opacity-50" />
          <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-sendura-blue/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 -bottom-32 h-72 w-72 rounded-full bg-sendura-cyan/20 blur-3xl" />
        </>
      )}

      <div className="relative grid grid-cols-1 gap-5 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {/* Tienda */}
        <FlowNode
          dark={dark}
          icon={<Store className="h-5 w-5" />}
          title="Tienda Shopify"
          subtitle="o link manual"
          color="blue"
        />
        <FlowConnector dark={dark} />

        {/* Selector */}
        <FlowNode
          dark={dark}
          icon={<MapPin className="h-5 w-5" />}
          title="Selector de ciudad"
          subtitle="Departamento + ciudad"
          color="cyan"
          highlighted
        />
        <FlowConnector dark={dark} branching />

        {/* Routing decision */}
        <div className="flex flex-col gap-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${senduraActive}-${shopifyActive}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="flex flex-col gap-3"
            >
              <FlowNode
                dark={dark}
                icon={<Sparkles className="h-5 w-5" />}
                title="Sendura Checkout"
                subtitle="Local · API"
                color="success"
                pulsing={senduraActive}
                dimmed={shopifyActive}
              />
              <FlowNode
                dark={dark}
                icon={<ShoppingBag className="h-5 w-5" />}
                title="Shopify Checkout"
                subtitle="Nacional"
                color="purple"
                pulsing={shopifyActive}
                dimmed={senduraActive}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function FlowNode({
  dark,
  icon,
  title,
  subtitle,
  color,
  pulsing,
  dimmed,
  highlighted,
}: {
  dark: boolean;
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  color: "blue" | "cyan" | "success" | "purple";
  pulsing?: boolean;
  dimmed?: boolean;
  highlighted?: boolean;
}) {
  const colorMap: Record<string, string> = {
    blue: dark ? "text-sendura-blue" : "text-sendura-blue",
    cyan: dark ? "text-sendura-cyan" : "text-cyan-600",
    success: dark ? "text-emerald-400" : "text-emerald-600",
    purple: dark ? "text-violet-300" : "text-violet-600",
  };
  const ringMap: Record<string, string> = {
    blue: "ring-sendura-blue/30",
    cyan: "ring-sendura-cyan/30",
    success: "ring-emerald-400/30",
    purple: "ring-violet-400/30",
  };
  return (
    <motion.div
      animate={{ opacity: dimmed ? 0.4 : 1 }}
      className={cn(
        "relative flex min-w-[160px] items-center gap-3 rounded-2xl border p-3.5",
        dark
          ? "border-white/10 bg-white/[0.03]"
          : "border-slate-200 bg-white shadow-card",
        pulsing && "ring-2 ring-offset-2 ring-offset-transparent",
        pulsing && ringMap[color],
        highlighted &&
          !dark &&
          "border-slate-300 bg-gradient-to-b from-white to-slate-50",
      )}
    >
      {pulsing && (
        <motion.span
          aria-hidden
          className={cn(
            "absolute -inset-0.5 rounded-2xl",
            color === "success" && "bg-emerald-500/10",
            color === "purple" && "bg-violet-500/10",
          )}
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
      )}
      <span
        className={cn(
          "relative flex h-10 w-10 items-center justify-center rounded-xl",
          dark ? "bg-white/[0.05]" : "bg-slate-50",
          colorMap[color],
        )}
      >
        {icon}
      </span>
      <div className="relative">
        <div
          className={cn(
            "text-sm font-semibold",
            dark ? "text-white" : "text-sendura-ink",
          )}
        >
          {title}
        </div>
        {subtitle && (
          <div
            className={cn(
              "text-xs",
              dark ? "text-white/50" : "text-slate-500",
            )}
          >
            {subtitle}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function FlowConnector({
  dark,
  branching,
}: {
  dark: boolean;
  branching?: boolean;
}) {
  return (
    <div className="flex items-center justify-center">
      <div className="flex flex-col items-center">
        <ArrowRight
          className={cn(
            "h-5 w-5",
            dark ? "text-white/30" : "text-slate-400",
            branching && "rotate-90 md:rotate-0",
          )}
        />
      </div>
    </div>
  );
}
