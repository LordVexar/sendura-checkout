"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { LandingNavbar } from "@/components/landing/navbar";
import { LandingFooter } from "@/components/landing/sections";
import { Button } from "@/components/ui/button";
import { PRICING_PLANS } from "@/lib/mock-data";
import { useUserStore } from "@/lib/user-store";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export default function PreciosPage() {
  const router = useRouter();
  const toast = useToast();
  const user = useUserStore((s) => s.user);
  const selectPlan = useUserStore((s) => s.selectPlan);

  function choosePlan(id: string) {
    const planId = id as "starter" | "growth" | "pro" | "enterprise";
    if (planId === "enterprise") {
      toast.info(
        "Plan Enterprise",
        "Te conectaremos con un Account Manager.",
      );
      return;
    }
    if (!user) {
      router.push(`/registro?plan=${planId}`);
      return;
    }
    selectPlan(planId);
    toast.success(
      "Plan seleccionado",
      "Te llevamos a conectar Shopify para aprobar el cobro.",
    );
    router.push("/dashboard/shopify");
  }

  return (
    <div className="min-h-screen bg-[#06111F] text-white">
      <LandingNavbar />
      <main>
        <section className="relative pb-12 pt-16">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-dot-dark opacity-50" />
          <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-sendura-blue/20 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-40 -z-10 h-[420px] w-[420px] rounded-full bg-sendura-cyan/15 blur-3xl" />
          <div className="mx-auto max-w-3xl px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/80">
              <Sparkles className="h-3.5 w-3.5 text-sendura-cyan" />
              Precios transparentes
            </div>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
              Planes que <span className="text-gradient-sendura">crecen</span>{" "}
              con tu operación
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-white/65">
              Paga por el volumen de pedidos que realmente envías. Sin sorpresas,
              sin contratos.
            </p>
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {PRICING_PLANS.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className={cn(
                    "relative rounded-2xl border p-6",
                    p.highlighted
                      ? "border-sendura-blue/30 bg-gradient-to-b from-sendura-blue/10 to-transparent shadow-[0_30px_60px_-30px_rgba(37,99,235,0.55)]"
                      : "border-white/10 bg-white/[0.03]",
                  )}
                >
                  {p.highlighted && (
                    <span className="absolute -top-2.5 left-6 inline-flex items-center rounded-full bg-gradient-to-r from-sendura-blue to-sendura-cyan px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Más elegido
                    </span>
                  )}
                  <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                  <p className="mt-1 text-sm text-white/60">{p.description}</p>
                  <div className="mt-4 flex items-end gap-1.5">
                    <span className="text-3xl font-bold text-white">
                      {p.price}
                    </span>
                    {p.period && (
                      <span className="pb-1.5 text-sm text-white/50">
                        {p.period}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 space-y-1 text-xs text-white/70">
                    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                      <div className="text-white">{p.orders}</div>
                      <div className="mt-1 text-white/50">
                        Exceso · {p.exceso}
                      </div>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 text-sm text-white/75">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sendura-cyan" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => choosePlan(p.id)}
                    variant={p.highlighted ? "gradient" : "landing"}
                    className="mt-6 w-full"
                  >
                    Elegir plan
                  </Button>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <h3 className="text-lg font-semibold text-white">
                ¿Qué incluye cada plan?
              </h3>
              <p className="mt-1 text-sm text-white/60">
                Todos los planes incluyen las funciones core de Sendura Checkout.
              </p>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-white/60">
                      <th className="pb-3 text-left font-medium">Función</th>
                      <th className="pb-3 text-center font-medium">Starter</th>
                      <th className="pb-3 text-center font-medium">Growth</th>
                      <th className="pb-3 text-center font-medium">Pro</th>
                      <th className="pb-3 text-center font-medium">
                        Enterprise
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-white/80">
                    {[
                      ["App Shopify", true, true, true, true],
                      ["Links manuales", true, true, true, true],
                      ["Guía PDF WhatsApp", true, true, true, true],
                      ["Dashboard", true, true, true, true],
                      [
                        "Soporte",
                        "Email",
                        "Prioritario",
                        "24/7",
                        "Dedicado",
                      ] as any,
                    ].map((row, idx) => (
                      <tr
                        key={idx}
                        className="border-t border-white/[0.07]"
                      >
                        <td className="py-3">{row[0] as string}</td>
                        {row.slice(1).map((cell: boolean | string, j: number) => (
                          <td key={j} className="py-3 text-center">
                            {typeof cell === "boolean" ? (
                              cell ? (
                                <Check className="mx-auto h-4 w-4 text-sendura-cyan" />
                              ) : (
                                <span className="text-white/30">—</span>
                              )
                            ) : (
                              cell
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
