"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastVariant = "success" | "error" | "info";

interface Toast {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  show: (t: Omit<Toast, "id">) => void;
  success: (title: string, description?: string) => void;
  error: (title: string, description?: string) => void;
  info: (title: string, description?: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const remove = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = React.useCallback<ToastContextValue["show"]>(
    (t) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev, { ...t, id }]);
      setTimeout(() => remove(id), 4200);
    },
    [remove],
  );

  const api = React.useMemo<ToastContextValue>(
    () => ({
      show,
      success: (title, description) =>
        show({ title, description, variant: "success" }),
      error: (title, description) =>
        show({ title, description, variant: "error" }),
      info: (title, description) =>
        show({ title, description, variant: "info" }),
    }),
    [show],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex w-[360px] flex-col gap-3">
        <AnimatePresence initial={false}>
          {toasts.map((t) => {
            const Icon =
              t.variant === "success"
                ? CheckCircle2
                : t.variant === "error"
                  ? AlertCircle
                  : Info;
            const color =
              t.variant === "success"
                ? "text-sendura-success"
                : t.variant === "error"
                  ? "text-sendura-danger"
                  : "text-sendura-blue";
            const ring =
              t.variant === "success"
                ? "ring-emerald-200"
                : t.variant === "error"
                  ? "ring-red-200"
                  : "ring-blue-200";
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className={cn(
                  "relative flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-elevated ring-1",
                  ring,
                )}
              >
                <div
                  className={cn(
                    "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50",
                    color,
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 pr-6">
                  <p className="text-sm font-semibold text-sendura-ink">
                    {t.title}
                  </p>
                  {t.description && (
                    <p className="mt-0.5 text-xs text-slate-500">
                      {t.description}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => remove(t.id)}
                  className="absolute right-3 top-3 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
