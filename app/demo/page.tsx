"use client";

import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { IS_DEMO } from "@/lib/config";

export default function DemoEntryPage() {
  return (
    <div className="min-h-screen bg-[#06111F] text-white">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 pb-16 pt-24 text-center">
        <Logo variant="dark" />
        <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-sendura-cyan">
          <Sparkles className="h-3.5 w-3.5" />
          Modo demo
        </div>
        <h1 className="mt-5 text-balance text-3xl font-bold leading-tight md:text-5xl">
          Mira Sendura Checkout funcionando con datos de ejemplo
        </h1>
        <p className="mt-4 max-w-xl text-balance text-white/65 md:text-lg">
          Una tienda demo con pedidos, métricas, cobertura y links manuales
          precargados. Útil para presentar a socios o explorar la plataforma
          antes de conectar tu tienda real.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/demo/dashboard">
            <Button variant="gradient" size="xl">
              Entrar al dashboard demo
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/registro">
            <Button variant="landing" size="xl">
              Crear cuenta real
            </Button>
          </Link>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left text-sm text-white/70">
          <p>
            <span className="font-semibold text-white">Cómo se controla:</span>{" "}
            la vista demo se enciende con la variable de entorno{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
              NEXT_PUBLIC_DEMO_MODE=true
            </code>
            .
          </p>
          <p className="mt-2 text-white/55">
            Estado actual:{" "}
            <span
              className={
                IS_DEMO ? "font-semibold text-emerald-300" : "font-semibold text-amber-300"
              }
            >
              {IS_DEMO ? "ACTIVO" : "INACTIVO"}
            </span>
            . {IS_DEMO
              ? "El dashboard mostrará la cuenta demo (FEM Suplementos)."
              : "El dashboard mostrará tu cuenta real o estados vacíos."}
          </p>
        </div>
      </div>
    </div>
  );
}
