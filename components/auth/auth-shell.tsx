"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "@/components/brand/logo";
import { CheckCircle2 } from "lucide-react";

interface AuthShellProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 bg-white lg:grid-cols-[1fr_540px]">
      {/* Left brand panel */}
      <div className="relative hidden overflow-hidden bg-[#06111F] lg:block">
        <div className="pointer-events-none absolute inset-0 bg-dot-dark opacity-50" />
        <div className="pointer-events-none absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-sendura-blue/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-10 h-[420px] w-[420px] rounded-full bg-sendura-cyan/20 blur-3xl" />

        <div className="relative flex h-full flex-col justify-between p-10">
          <Link href="/">
            <Logo variant="dark" />
          </Link>
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-balance text-3xl font-bold leading-tight text-white"
            >
              El checkout que decide entre{" "}
              <span className="text-gradient-sendura">Sendura</span> y{" "}
              <span className="text-gradient-sendura">Shopify</span>{" "}
              automáticamente.
            </motion.h2>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              {[
                "Pregunta ciudad antes de pagar",
                "Crea pedidos en Sendura por API",
                "Envía la guía PDF al WhatsApp del cliente",
                "Sin duplicados ni operación manual",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="text-xs uppercase tracking-wider text-white/40">
                Hecho para operaciones reales
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs text-white/75">
                {[
                  { v: "5 min", l: "instalación" },
                  { v: "100%", l: "Shopify-friendly" },
                  { v: "0", l: "duplicados" },
                ].map((it) => (
                  <div
                    key={it.l}
                    className="rounded-xl border border-white/10 bg-white/[0.03] py-2"
                  >
                    <div className="text-base font-bold text-white">{it.v}</div>
                    <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/50">
                      {it.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="text-xs text-white/40">
            © {new Date().getFullYear()} Sendura · Hecho en Colombia
          </div>
        </div>
      </div>

      {/* Right form area */}
      <div className="flex flex-col items-center justify-center px-6 py-10 lg:px-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-6">
            <Link href="/">
              <Logo />
            </Link>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-2xl font-bold tracking-tight text-sendura-ink">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>
            )}
            <div className="mt-7">{children}</div>
            {footer && <div className="mt-6">{footer}</div>}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
