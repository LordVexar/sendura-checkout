"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface PlanUsageBarProps {
  used: number;
  total: number;
  label?: string;
  className?: string;
}

export function PlanUsageBar({
  used,
  total,
  label,
  className,
}: PlanUsageBarProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const pct = Math.min(100, Math.round((used / total) * 100));

  const color =
    pct < 70
      ? "from-sendura-blue to-sendura-cyan"
      : pct < 90
        ? "from-amber-400 to-amber-500"
        : "from-red-500 to-red-600";

  return (
    <div ref={ref} className={cn("w-full", className)}>
      {label && (
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-sendura-ink">{label}</span>
          <span className="font-mono text-xs text-slate-500">
            {used.toLocaleString("es-CO")} / {total.toLocaleString("es-CO")}
          </span>
        </div>
      )}
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: inView ? `${pct}%` : 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "absolute inset-y-0 left-0 rounded-full bg-gradient-to-r",
            color,
          )}
        />
      </div>
      <div className="mt-1.5 flex justify-end text-xs font-medium text-slate-500">
        {pct}% usado
      </div>
    </div>
  );
}
