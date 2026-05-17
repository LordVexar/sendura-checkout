"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { useUserStore } from "@/lib/user-store";

export default function LoginPage() {
  const router = useRouter();
  const toast = useToast();
  const user = useUserStore((s) => s.user);
  const onboarding = useUserStore((s) => s.onboarding);
  const [loading, setLoading] = React.useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Bienvenido de vuelta");
      const complete =
        !!user && Object.values(onboarding).every(Boolean);
      router.push(complete ? "/dashboard" : "/dashboard/onboarding");
    }, 600);
  }

  return (
    <AuthShell
      title="Inicia sesión"
      subtitle="Accede a tu panel de Sendura Checkout."
      footer={
        <p className="text-center text-sm text-slate-500">
          ¿No tienes cuenta?{" "}
          <Link
            href="/registro"
            className="font-semibold text-sendura-blue hover:underline"
          >
            Crear cuenta
          </Link>
        </p>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          type="email"
          label="Email"
          placeholder="tu@correo.com"
          icon={<Mail className="h-4 w-4" />}
          required
        />
        <Input
          type="password"
          label="Contraseña"
          placeholder="••••••••"
          icon={<Lock className="h-4 w-4" />}
          required
        />
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-slate-500">
            <input type="checkbox" className="rounded border-slate-300" />
            Mantener sesión iniciada
          </label>
          <a href="#" className="font-semibold text-sendura-blue hover:underline">
            ¿Olvidaste tu contraseña?
          </a>
        </div>
        <Button
          type="submit"
          variant="gradient"
          size="lg"
          loading={loading}
          className="w-full"
        >
          Ingresar
        </Button>
      </form>
    </AuthShell>
  );
}
