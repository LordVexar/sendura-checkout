"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sendura-blue/40 focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        primary:
          "bg-sendura-blue text-white shadow-[0_1px_2px_rgba(15,23,42,.16),0_8px_20px_-8px_rgba(37,99,235,.55)] hover:bg-blue-600 hover:shadow-[0_2px_4px_rgba(15,23,42,.18),0_14px_30px_-10px_rgba(37,99,235,.7)] hover:-translate-y-[1px] active:translate-y-0",
        ghost:
          "bg-transparent text-sendura-ink hover:bg-slate-100",
        outline:
          "border border-slate-200 bg-white text-sendura-ink hover:bg-slate-50 hover:border-slate-300",
        dark: "bg-sendura-ink text-white hover:bg-slate-900",
        success:
          "bg-sendura-success text-white hover:bg-emerald-600 shadow-[0_1px_2px_rgba(15,23,42,.16),0_8px_20px_-8px_rgba(22,163,74,.55)]",
        danger:
          "bg-sendura-danger text-white hover:bg-red-600 shadow-[0_1px_2px_rgba(15,23,42,.16),0_8px_20px_-8px_rgba(239,68,68,.55)]",
        gradient:
          "text-white bg-gradient-to-r from-sendura-blue to-sendura-cyan hover:from-blue-600 hover:to-cyan-500 shadow-[0_1px_2px_rgba(15,23,42,.18),0_10px_30px_-10px_rgba(37,99,235,.7)] hover:-translate-y-[1px] active:translate-y-0",
        landing:
          "text-white border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10",
      },
      size: {
        sm: "h-9 px-3 text-xs",
        md: "h-10 px-4",
        lg: "h-11 px-5",
        xl: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          </span>
        )}
        <span
          className={cn(
            "inline-flex items-center gap-2",
            loading && "opacity-0",
          )}
        >
          {children}
        </span>
      </button>
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
