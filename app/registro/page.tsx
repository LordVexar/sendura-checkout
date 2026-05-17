"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Phone, Store, User } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { useUserStore } from "@/lib/user-store";
import { cn } from "@/lib/utils";

export default function RegistroPage() {
  return (
    <React.Suspense fallback={null}>
      <RegistroInner />
    </React.Suspense>
  );
}

function RegistroInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useToast();
  const registerUser = useUserStore((s) => s.registerUser);
  const selectPlan = useUserStore((s) => s.selectPlan);
  const [loading, setLoading] = React.useState(false);
  const [storeType, setStoreType] = React.useState<
    "shopify" | "whatsapp" | "ambos"
  >("ambos");

  const planParam = searchParams?.get("plan");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const fd = new FormData(form);
    const name = (fd.get("name") as string)?.trim();
    const email = (fd.get("email") as string)?.trim();
    const phone = (fd.get("phone") as string)?.trim() || undefined;
    const storeName = (fd.get("storeName") as string)?.trim();

    if (!name || !email || !storeName) {
      toast.error("Completa los campos obligatorios");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      registerUser({ name, email, phone, storeName, storeType });
      const validPlans = ["starter", "growth", "pro"] as const;
      if (planParam && (validPlans as readonly string[]).includes(planParam)) {
        selectPlan(planParam as (typeof validPlans)[number]);
      }
      setLoading(false);
      toast.success("Cuenta creada", "Te llevamos al onboarding.");
      router.push(
        planParam ? `/dashboard/shopify` : "/dashboard/onboarding",
      );
    }, 700);
  }

  return (
    <AuthShell
      title="Crea tu cuenta"
      subtitle="Empieza a enrutar tus pedidos a Sendura o Shopify en minutos."
      footer={
        <p className="text-center text-sm text-slate-500">
          ¿Ya tienes cuenta?{" "}
          <Link
            href="/login"
            className="font-semibold text-sendura-blue hover:underline"
          >
            Inicia sesión
          </Link>
        </p>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          name="name"
          label="Nombre"
          placeholder="Tu nombre completo"
          icon={<User className="h-4 w-4" />}
          required
        />
        <Input
          name="email"
          type="email"
          label="Email"
          placeholder="tu@correo.com"
          icon={<Mail className="h-4 w-4" />}
          required
        />
        <Input
          name="phone"
          label="Teléfono"
          placeholder="+57 300 000 0000"
          icon={<Phone className="h-4 w-4" />}
        />
        <Input
          name="storeName"
          label="Nombre de la tienda"
          placeholder="Ej. Tu marca"
          icon={<Store className="h-4 w-4" />}
          required
        />

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Tipo de tienda
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "shopify", label: "Shopify" },
              { id: "whatsapp", label: "WhatsApp" },
              { id: "ambos", label: "Ambos" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStoreType(opt.id as any)}
                className={cn(
                  "rounded-xl border px-3 py-2.5 text-sm font-medium transition-all",
                  storeType === opt.id
                    ? "border-sendura-blue bg-sendura-blue/5 text-sendura-blue ring-2 ring-sendura-blue/15"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <Button
          type="submit"
          variant="gradient"
          size="lg"
          loading={loading}
          className="w-full"
        >
          Crear cuenta
        </Button>
        <p className="text-center text-xs text-slate-400">
          Al continuar aceptas los términos y la política de privacidad de
          Sendura.
        </p>
      </form>
    </AuthShell>
  );
}
