"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TabsProps {
  value: string;
  onChange: (v: string) => void;
  items: { id: string; label: string; count?: number }[];
  className?: string;
}

export function Tabs({ value, onChange, items, className }: TabsProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1",
        className,
      )}
    >
      {items.map((it) => {
        const active = value === it.id;
        return (
          <button
            key={it.id}
            type="button"
            onClick={() => onChange(it.id)}
            className={cn(
              "relative inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-500 transition-colors",
              active && "text-sendura-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId="tabHighlight"
                className="absolute inset-0 -z-10 rounded-lg bg-slate-100"
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
              />
            )}
            {it.label}
            {typeof it.count === "number" && (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                  active
                    ? "bg-sendura-blue/10 text-sendura-blue"
                    : "bg-slate-100 text-slate-500",
                )}
              >
                {it.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
