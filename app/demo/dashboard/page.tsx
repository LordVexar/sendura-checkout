"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { IS_DEMO } from "@/lib/config";

export default function DemoDashboardEntry() {
  const router = useRouter();
  if (IS_DEMO) {
    // En modo demo el /dashboard ya muestra todo el contenido demo.
    router.replace("/dashboard");
  }
  return (
    <div className="min-h-screen bg-[#06111F] text-white">
      <div className="mx-auto flex max-w-2xl flex-col items-center px-5 pb-16 pt-20 text-center">
        <Logo variant="dark" />
        <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
          <AlertTriangle className="h-3.5 w-3.5" />
          Demo no activado
        </div>
        <h1 className="mt-5 text-balance text-3xl font-bold leading-tight md:text-4xl">
          Activa el modo demo para ver el dashboard con datos de ejemplo
        </h1>
        <p className="mt-3 max-w-xl text-balance text-white/65">
          Pon{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
            NEXT_PUBLIC_DEMO_MODE=true
          </code>{" "}
          en{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
            .env.local
          </code>{" "}
          y reinicia el servidor. Una vez activado, esta misma ruta y{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
            /dashboard
          </code>{" "}
          mostrarán la cuenta demo.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/dashboard">
            <Button variant="gradient" size="xl">
              Ir al dashboard real
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/registro">
            <Button variant="landing" size="xl">
              Crear cuenta
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
