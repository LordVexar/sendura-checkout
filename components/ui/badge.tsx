"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
  {
    variants: {
      tone: {
        neutral: "bg-slate-100 text-slate-700",
        blue: "bg-blue-50 text-sendura-blue ring-1 ring-blue-100",
        cyan: "bg-cyan-50 text-cyan-700 ring-1 ring-cyan-100",
        green: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100",
        amber: "bg-amber-50 text-amber-700 ring-1 ring-amber-100",
        red: "bg-red-50 text-red-700 ring-1 ring-red-100",
        purple: "bg-violet-50 text-violet-700 ring-1 ring-violet-100",
        dark: "bg-sendura-ink text-white",
      },
      withDot: {
        true: "",
        false: "",
      },
    },
    defaultVariants: {
      tone: "neutral",
      withDot: false,
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, withDot, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone, withDot }), className)} {...props}>
      {withDot && (
        <span
          className={cn(
            "inline-block h-1.5 w-1.5 rounded-full",
            tone === "green" && "bg-emerald-500",
            tone === "blue" && "bg-sendura-blue",
            tone === "cyan" && "bg-cyan-500",
            tone === "amber" && "bg-amber-500",
            tone === "red" && "bg-red-500",
            tone === "purple" && "bg-violet-500",
            (tone === "neutral" || !tone) && "bg-slate-500",
            tone === "dark" && "bg-cyan-300",
          )}
        />
      )}
      {children}
    </span>
  );
}
