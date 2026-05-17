"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  icon?: React.ReactNode;
  trailing?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, icon, trailing, id, ...props }, ref) => {
    const reactId = React.useId();
    const inputId = id || reactId;
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
          >
            {label}
          </label>
        )}
        <div
          className={cn(
            "ring-sendura group flex h-11 w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 transition-all focus-within:border-sendura-blue focus-within:ring-2 focus-within:ring-sendura-blue/25 hover:border-slate-300",
          )}
        >
          {icon && (
            <span className="text-slate-400 group-focus-within:text-sendura-blue">
              {icon}
            </span>
          )}
          <input
            id={inputId}
            ref={ref}
            className={cn(
              "h-full w-full bg-transparent text-sm text-sendura-ink outline-none placeholder:text-slate-400",
              className,
            )}
            {...props}
          />
          {trailing}
        </div>
        {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
      </div>
    );
  },
);
Input.displayName = "Input";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, hint, id, ...props }, ref) => {
    const reactId = React.useId();
    const inputId = id || reactId;
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
          >
            {label}
          </label>
        )}
        <textarea
          id={inputId}
          ref={ref}
          className={cn(
            "w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-sendura-ink outline-none transition-all hover:border-slate-300 focus:border-sendura-blue focus:ring-2 focus:ring-sendura-blue/25 placeholder:text-slate-400",
            className,
          )}
          {...props}
        />
        {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
      </div>
    );
  },
);
Textarea.displayName = "Textarea";
