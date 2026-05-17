"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  MessageCircle,
  Lock,
  CreditCard,
  Banknote,
  Package,
  AlertTriangle,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { SearchableSelect } from "@/components/ui/searchable-select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { useAppData } from "@/lib/app-data";
import { DEPARTMENTS, CITIES_BY_DEPT, decideRoute } from "@/lib/mock-data";
import { formatCOP, cn } from "@/lib/utils";

type Stage = "form" | "loading" | "success";

interface SuccessData {
  order_id: number;
  order_number: string;
  guia_number: string;
  guide_pdf_url?: string | null;
  guide_pdf_status: "available" | "pending";
}

const DEMO_ITEMS = [
  { name: "Producto principal", sku: "PROD-DEMO-01", qty: 1, price: 89000 },
];

export default function CheckoutPage() {
  const params = useParams<{ sessionId: string }>();
  const toast = useToast();
  const data = useAppData();
  const [stage, setStage] = React.useState<Stage>("form");
  const [success, setSuccess] = React.useState<SuccessData | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  // Form state
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [dept, setDept] = React.useState("Bogotá, D.C.");
  const [city, setCity] = React.useState("Bogotá DC");
  const [address1, setAddress1] = React.useState("");
  const [address2, setAddress2] = React.useState("");
  const [cod, setCod] = React.useState(false);
  const [payment, setPayment] = React.useState<
    "card" | "pse" | "nequi" | "cod"
  >("card");

  const storeName = data.store?.name ?? "Sendura Checkout";

  const route = React.useMemo(
    () => (city && dept ? decideRoute(dept, city, data.coverageCities) : null),
    [dept, city, data.coverageCities],
  );

  const items = DEMO_ITEMS;
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = route?.route === "sendura-local" ? 12000 : 18000;
  const total = subtotal + shipping;

  async function confirm(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    // Validaciones
    if (!firstName.trim() || !lastName.trim()) {
      toast.error("Nombre y apellido son requeridos");
      return;
    }
    if (!phone.trim()) {
      toast.error("El teléfono es requerido", "Lo usamos para entrega y WhatsApp.");
      return;
    }
    if (!address1.trim()) {
      toast.error("La dirección es requerida");
      return;
    }
    if (!dept || !city) {
      toast.error("Selecciona departamento y ciudad");
      return;
    }
    for (const it of items) {
      if (!it.sku) {
        toast.error(
          "Este producto no tiene SKU.",
          "El SKU debe existir y estar activo en Inventarios de Sendura.",
        );
        return;
      }
    }

    setStage("loading");

    // Si la ruta es nacional, redirigir a Shopify (simulado).
    if (route?.route === "shopify-nacional") {
      setTimeout(() => {
        setSuccess({
          order_id: 0,
          order_number: "",
          guia_number: "",
          guide_pdf_status: "pending",
        });
        setStage("success");
      }, 700);
      return;
    }

    // Ruta local: llamar al endpoint /api/sendura/orders
    const customerName = `${firstName} ${lastName}`.trim();
    const orderNumberLocal = `#SCH-${Math.floor(10000 + Math.random() * 89999)}`;

    const payload = {
      payload: {
        order_number: orderNumberLocal,
        shopify_id: `checkout_${params.sessionId}`,
        customer_name: customerName,
        customer_email: email || undefined,
        customer_phone: phone,
        shipping_address_1: address1,
        shipping_address_2: address2 || undefined,
        shipping_city: city,
        shipping_province: dept,
        shipping_country: "Colombia",
        notes: `Canal: Shopify | Ruta: Sendura Local | Pago: ${
          cod || payment === "cod" ? "Contraentrega" : payment.toUpperCase()
        } | Session: ${params.sessionId}`,
        total_price: total,
        financial_status:
          cod || payment === "cod" ? ("pending" as const) : ("paid" as const),
        items: items.map((it) => ({
          sku: it.sku,
          name: it.name,
          quantity: it.qty,
          price: it.price,
        })),
      },
      meta: {
        checkoutSessionId: String(params.sessionId),
      },
    };

    try {
      const res = await fetch("/api/sendura/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!res.ok || !body.ok) {
        setErrorMsg(body.message || "No fue posible crear el pedido en Sendura.");
        setStage("form");
        toast.error(body.message || "Error al crear el pedido");
        return;
      }
      setSuccess({
        order_id: body.order_id,
        order_number: body.order_number,
        guia_number: body.guia_number,
        guide_pdf_url: body.guide_pdf_url,
        guide_pdf_status: body.guide_pdf_status,
      });
      setStage("success");
      toast.success("Pedido creado", `Guía ${body.guia_number}`);
    } catch (e: any) {
      setErrorMsg("No fue posible conectar con Sendura.");
      setStage("form");
      toast.error("Error de red", "Inténtalo de nuevo en unos segundos.");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="hidden h-5 w-px bg-slate-200 md:inline-block" />
            <span className="hidden text-xs font-semibold text-slate-500 md:inline">
              {storeName}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Lock className="h-3.5 w-3.5" />
            Pago seguro · cifrado
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 md:px-5 md:py-10">
        <AnimatePresence mode="wait">
          {stage === "success" && success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-elevated md:p-10"
            >
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-[0_10px_30px_-8px_rgba(16,185,129,0.6)]"
              >
                <CheckCircle2 className="h-8 w-8" />
              </motion.div>
              <h1 className="mt-5 text-2xl font-bold tracking-tight text-sendura-ink">
                {success.guia_number
                  ? "Pedido creado correctamente"
                  : "Redirigido al checkout Shopify"}
              </h1>
              {success.guia_number ? (
                <>
                  <p className="mt-2 text-sm text-slate-600">
                    Guía:{" "}
                    <span className="font-mono font-semibold text-sendura-ink">
                      {success.guia_number}
                    </span>
                  </p>
                  {success.guide_pdf_status === "available" ? (
                    <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 text-left">
                      <div className="flex items-center gap-2 text-emerald-700">
                        <MessageCircle className="h-4 w-4" />
                        <span className="text-sm font-semibold">
                          Tu guía será enviada por WhatsApp.
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-emerald-700/80">
                        Te llegará un mensaje con el PDF y el número de
                        seguimiento.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 text-left">
                      <div className="flex items-center gap-2 text-amber-700">
                        <AlertTriangle className="h-4 w-4" />
                        <span className="text-sm font-semibold">
                          Tu guía fue generada.
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-amber-700/80">
                        El PDF quedará pendiente de sincronización y se enviará
                        cuando esté disponible.
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <p className="mt-2 text-sm text-slate-600">
                  Tu ciudad no está en cobertura Sendura. Estás siendo
                  redirigido al checkout normal de Shopify.
                </p>
              )}
              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                <span className="font-mono text-slate-500">
                  Sesión: {params.sessionId}
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_400px]"
            >
              <form onSubmit={confirm} className="space-y-5">
                {errorMsg && (
                  <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50/60 p-4 text-sm text-red-700">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                      <div className="font-semibold">No se pudo crear el pedido</div>
                      <p className="mt-0.5 text-xs">{errorMsg}</p>
                    </div>
                  </div>
                )}

                <Section title="Datos del cliente">
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <Input
                      label="Nombre *"
                      placeholder="Tu nombre"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                    <Input
                      label="Apellido *"
                      placeholder="Tu apellido"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                    <Input
                      label="Email"
                      type="email"
                      placeholder="tu@correo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <Input
                      label="Teléfono *"
                      placeholder="+57 300 000 0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      hint="Lo usamos para entrega y enviar la guía por WhatsApp."
                      required
                    />
                  </div>
                </Section>

                <Section title="¿A dónde lo enviamos?">
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <SearchableSelect
                      label="Departamento *"
                      value={dept}
                      onChange={(v) => {
                        setDept(v);
                        setCity("");
                      }}
                      options={DEPARTMENTS}
                    />
                    <SearchableSelect
                      label="Ciudad *"
                      value={city}
                      onChange={setCity}
                      options={dept ? CITIES_BY_DEPT[dept] || [] : []}
                      disabled={!dept}
                    />
                    <div className="md:col-span-2">
                      <Input
                        label="Dirección *"
                        placeholder="Ej. Carrera 14 #93-22"
                        value={address1}
                        onChange={(e) => setAddress1(e.target.value)}
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Input
                        label="Complemento / referencia"
                        placeholder="Ej. Apto 502, Torre 3. Dejar en portería."
                        value={address2}
                        onChange={(e) => setAddress2(e.target.value)}
                      />
                    </div>
                  </div>

                  <AnimatePresence>
                    {route && (
                      <motion.div
                        key={route.route}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className={cn(
                          "mt-4 flex items-center gap-3 rounded-xl border p-3.5",
                          route.route === "sendura-local"
                            ? "border-cyan-200 bg-cyan-50/50"
                            : "border-violet-200 bg-violet-50/50",
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-9 w-9 items-center justify-center rounded-xl",
                            route.route === "sendura-local"
                              ? "bg-white text-cyan-600"
                              : "bg-white text-violet-600",
                          )}
                        >
                          <Sparkles className="h-4 w-4" />
                        </span>
                        <div className="text-xs text-slate-600">
                          <div className="font-semibold text-sendura-ink">
                            {route.route === "sendura-local"
                              ? "Entrega Sendura Local"
                              : "Envío Shopify Nacional"}
                          </div>
                          {route.reason}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Section>

                <Section title="Método de pago">
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                    {[
                      { id: "card", label: "Tarjeta", icon: CreditCard },
                      { id: "pse", label: "PSE", icon: Banknote },
                      { id: "nequi", label: "Nequi", icon: Banknote },
                      { id: "cod", label: "Contraentrega", icon: Package },
                    ].map((p) => {
                      const Icon = p.icon;
                      const active = payment === p.id;
                      return (
                        <button
                          type="button"
                          key={p.id}
                          onClick={() => setPayment(p.id as any)}
                          className={cn(
                            "rounded-xl border p-3 text-left transition-all",
                            active
                              ? "border-sendura-blue bg-blue-50/60 ring-2 ring-sendura-blue/15"
                              : "border-slate-200 bg-white hover:border-slate-300",
                          )}
                        >
                          <Icon
                            className={cn(
                              "h-4 w-4",
                              active ? "text-sendura-blue" : "text-slate-500",
                            )}
                          />
                          <div className="mt-1.5 text-xs font-semibold text-sendura-ink">
                            {p.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3.5">
                    <Switch
                      checked={cod}
                      onChange={setCod}
                      label="Permitir contraentrega como respaldo"
                      description="Si el pago digital falla, el cliente puede pagar al recibir."
                    />
                  </div>
                </Section>

                <Button
                  type="submit"
                  variant="gradient"
                  size="xl"
                  className="w-full"
                >
                  <Lock className="h-4 w-4" />
                  Confirmar pedido · {formatCOP(total)}
                </Button>
                <p className="text-center text-xs text-slate-500">
                  Al confirmar aceptas los términos de {storeName}.
                </p>
              </form>

              <aside className="space-y-4 lg:sticky lg:top-4 lg:self-start">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-sendura-ink">
                      Resumen del pedido
                    </h3>
                    <Badge tone="cyan" withDot>
                      Sendura Checkout
                    </Badge>
                  </div>

                  <ul className="mt-4 space-y-3">
                    {items.map((it, i) => (
                      <li
                        key={i}
                        className="flex items-start justify-between gap-3"
                      >
                        <div>
                          <div className="text-sm font-medium text-sendura-ink">
                            {it.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            SKU{" "}
                            <span className="font-mono">{it.sku}</span> ·
                            cantidad {it.qty}
                          </div>
                        </div>
                        <div className="text-sm font-semibold text-sendura-ink">
                          {formatCOP(it.price * it.qty)}
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-sm">
                    <Row label="Subtotal" value={formatCOP(subtotal)} />
                    <Row
                      label={
                        route?.route === "sendura-local"
                          ? "Envío local"
                          : "Envío nacional"
                      }
                      value={formatCOP(shipping)}
                    />
                    <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-base font-bold text-sendura-ink">
                      <span>Total</span>
                      <span>{formatCOP(total)}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-emerald-50/60 via-white to-cyan-50/40 p-5 shadow-card">
                  <ShieldCheck className="h-5 w-5 text-emerald-500" />
                  <p className="mt-2 text-sm font-semibold text-sendura-ink">
                    Compra protegida
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Tu información viaja cifrada. Sendura procesa el pedido y
                    envía la guía al WhatsApp de tu cliente.
                  </p>
                </div>
              </aside>
            </motion.div>
          )}
        </AnimatePresence>

        {stage === "loading" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur"
          >
            <div className="flex flex-col items-center gap-3">
              <span className="h-10 w-10 animate-spin rounded-full border-4 border-sendura-blue border-t-transparent" />
              <p className="text-sm font-semibold text-sendura-ink">
                Creando tu pedido en Sendura...
              </p>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </h3>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-slate-500">
      <span>{label}</span>
      <span className="text-sendura-ink">{value}</span>
    </div>
  );
}
