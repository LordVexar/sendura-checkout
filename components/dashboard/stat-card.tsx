"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "@/components/ui/animated-number";

interface StatCardProps {
  label: string;
  value: number;
  format?: (n: number) => string;
  icon?: React.ReactNode;
  delta?: number;
  hint?: string;
  tone?: "blue" | "cyan" | "purple" | "amber" | "green";
}

export function StatCard({
  label,
  value,
  format,
  icon,
  delta,
  hint,
  tone = "blue",
}: StatCardProps) {
  const toneMap: Record<string, string> = {
    blue: "from-blue-500/10 to-blue-500/0 text-sendura-blue",
    cyan: "from-cyan-400/10 to-cyan-400/0 text-cyan-600",
    purple: "from-violet-500/10 to-violet-500/0 text-violet-600",
    amber: "from-amber-400/10 to-amber-400/0 text-amber-600",
    green: "from-emerald-500/10 to-emerald-500/0 text-emerald-600",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition-shadow hover:shadow-elevated"
    >
      <div
        className={cn(
          "pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br opacity-90 blur-2xl",
          toneMap[tone],
        )}
      />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {label}
          </p>
          <div className="mt-2 flex items-end gap-2">
            <AnimatedNumber
              value={value}
              format={format}
              className="text-2xl font-bold tracking-tight text-sendura-ink"
            />
            {typeof delta === "number" && (
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-semibold",
                  delta >= 0
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700",
                )}
              >
                {delta >= 0 ? (
                  <ArrowUp className="h-3 w-3" />
                ) : (
                  <ArrowDown className="h-3 w-3" />
                )}
                {Math.abs(delta)}%
              </span>
            )}
          </div>
          {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
        </div>
        {icon && (
          <span
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50",
              toneMap[tone].split(" ").pop(),
            )}
          >
            {icon}
          </span>
        )}
      </div>
    </motion.div>
  );
}
