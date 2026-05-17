"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Link as LinkIcon,
  Plus,
  Sparkles,
  Smartphone,
  ShoppingBag,
  MessageCircle,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { SearchableSelect } from "@/components/ui/searchable-select";
import { CopyButton } from "@/components/ui/copy-button";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/ui/toast";
import {
  SubscriptionBanner,
  useFeatureAllowed,
} from "@/components/billing/feature-gate";
import { useUserStore } from "@/lib/user-store";
import { useAppData } from "@/lib/app-data";
import type { ManualLink } from "@/lib/mock-data";
import { formatCOP, cn } from "@/lib/utils";

const CHANNELS = [
  "WhatsApp",
  "SellerChat",
  "TikTok",
  "Instagram",
  "Facebook",
  "Otro",
];
const PAYMENTS = ["Tarjeta", "PSE", "Nequi", "Daviplata", "Contraentrega"];

export default function CheckoutManualPage() {
  const toast = useToast();
  const data = useAppData();
  const access = useFeatureAllowed("manual-checkout");
  const addManualLink = useUserStore((s) => s.addManualLink);

  const [demoLinks, setDemoLinks] = React.useState<ManualLink[]>(
    data.manualLinks,
  );
  React.useEffect(() => {
    if (data.isDemo) setDemoLinks(data.manualLinks);
  }, [data.isDemo, data.manualLinks]);
  const links = data.isDemo ? demoLinks : data.manualLinks;

  const [product, setProduct] = React.useState("");
  const [sku, setSku] = React.useState("");
  const [price, setPrice] = React.useState("89000");
  const [qty, setQty] = React.useState("1");
  const [payment, setPayment] = React.useState("Tarjeta");
  const [cod, setCod] = React.useState(true);
  const [exp, setExp] = React.useState("48h");
  const [channel, setChannel] = React.useState("WhatsApp");
  const [generated, setGenerated] = React.useState<string | null>(null);

  function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!access.allowed) {
      toast.error("Activa tu plan", access.reason);
      return;
    }
    if (!product) {
      toast.error("Agrega un producto o nombre del cobro");
      return;
    }
    if (!sku.trim()) {
      toast.error(
        "El SKU es obligatorio",
        "Debe existir y estar activo en Inventarios de Sendura.",
      );
      return;
    }
    const code = Math.random().toString(36).slice(2, 8);
    const url = `https://pay.sendura.co/c/${code}`;
    const newLink: ManualLink = {
      id: code,
      product,
      price: Number(price),
      channel: channel as any,
      status: "activo",
      url,
      createdAt: "Hoy",
    };
    if (data.isDemo) {
      setDemoLinks((prev) => [newLink, ...prev]);
    } else {
      addManualLink(newLink);
    }
    setGenerated(url);
    toast.success("Link generado", "Listo para enviar al cliente.");
  }

  return (
    <div>
      <PageHeader
        title="Checkout manual"
        description="Crea links de pago para WhatsApp, SellerChat, TikTok e Instagram en segundos."
        badge={
          <Badge tone="blue" withDot className="ml-2">
            Multi-canal
          </Badge>
        }
      />

      {!access.allowed && <SubscriptionBanner reason={access.reason} />}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <form
          onSubmit={generate}
          className="space-y-6"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-sendura-blue">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <h3 className="text-base font-semibold text-sendura-ink">
                Producto
              </h3>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input
                label="Producto / descripción *"
                placeholder="Ej. Cobro especial cliente"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
              />
              <Input
                label="SKU *"
                placeholder="Ej. TSHIRT-BLK-M"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                hint="Debe existir y estar activo en Inventarios de Sendura"
              />
              <Input
                label="Precio (COP) *"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                inputMode="numeric"
              />
              <Input
                label="Cantidad"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                inputMode="numeric"
              />
              <SearchableSelect
                label="Método de pago"
                value={payment}
                onChange={setPayment}
                options={PAYMENTS}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="text-base font-semibold text-sendura-ink">
              Entrega
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              <SearchableSelect
                label="Expiración del link"
                value={exp}
                onChange={setExp}
                options={["24h", "48h", "7 días", "Sin expiración"]}
              />
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <Switch
                  checked={cod}
                  onChange={setCod}
                  label="Permitir contraentrega"
                  description="El cliente paga al recibir el pedido."
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="text-base font-semibold text-sendura-ink">
              Canal de origen
            </h3>
            <p className="text-sm text-slate-500">
              Sabremos por dónde llegó este pedido en tus reportes.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-6">
              {CHANNELS.map((c) => (
                <button
                  type="button"
                  key={c}
                  onClick={() => setChannel(c)}
                  className={cn(
                    "rounded-xl border px-3 py-2 text-xs font-medium transition-all",
                    channel === c
                      ? "border-sendura-blue bg-blue-50/60 text-sendura-blue ring-2 ring-sendura-blue/15"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" variant="gradient" size="lg">
            <Plus className="h-4 w-4" />
            Generar link
          </Button>

          <AnimatePresence>
            {generated && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5"
              >
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 className="h-5 w-5" />
                  <h4 className="text-sm font-semibold">Link generado</h4>
                </div>
                <p className="mt-1 text-xs text-emerald-700/80">
                  Copia este link y envíalo por WhatsApp o SellerChat.
                </p>
                <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-white p-2.5">
                  <code className="flex-1 truncate font-mono text-xs text-sendura-ink">
                    {generated}
                  </code>
                  <CopyButton value={generated} label="Copiar link" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-sendura-blue" />
              <h4 className="text-sm font-semibold text-sendura-ink">
                Preview del checkout
              </h4>
            </div>
            <div className="mt-4 rounded-xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-4">
              <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-card">
                <div className="text-[10px] font-bold uppercase tracking-wider text-sendura-blue">
                  Sendura Checkout
                </div>
                <div className="mt-2 text-sm font-semibold text-sendura-ink">
                  {product || "Tu producto"}
                </div>
                <div className="mt-0.5 text-xs text-slate-500">
                  Cantidad: {qty || 1}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs text-slate-500">Total</span>
                  <span className="text-base font-bold text-sendura-ink">
                    {formatCOP(Number(price || 0) * Number(qty || 1))}
                  </span>
                </div>
                <motion.div
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity }}
                  className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-lg bg-gradient-to-r from-sendura-blue to-sendura-cyan text-sm font-semibold text-white"
                >
                  Confirmar pedido
                </motion.div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50/60 via-white to-cyan-50/40 p-5">
            <Smartphone className="h-5 w-5 text-sendura-blue" />
            <p className="mt-2 text-sm font-semibold text-sendura-ink">
              Vende por WhatsApp en segundos.
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Pega el link en tu chat y deja que Sendura haga el resto.
            </p>
          </div>
        </aside>
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-sendura-ink">
            Links creados
          </h3>
          {links.length > 0 && (
            <span className="text-xs text-slate-500">
              {links.length} en total
            </span>
          )}
        </div>
        {links.length === 0 ? (
          <EmptyState
            icon={<LinkIcon className="h-5 w-5" />}
            title="Crea tu primer checkout manual"
            description="Genera un link de pago y compártelo por WhatsApp, SellerChat, TikTok o Instagram."
          />
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white shadow-card">
            <ul className="divide-y divide-slate-100">
              {links.map((l) => (
                <li
                  key={l.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-slate-50/60"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-xl",
                        l.status === "activo"
                          ? "bg-emerald-50 text-emerald-600"
                          : l.status === "usado"
                            ? "bg-blue-50 text-sendura-blue"
                            : "bg-slate-100 text-slate-500",
                      )}
                    >
                      <LinkIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-sendura-ink">
                        {l.product}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                        <Badge tone="neutral">
                          <MessageCircle className="h-3 w-3" />
                          {l.channel}
                        </Badge>
                        <Badge
                          tone={
                            l.status === "activo"
                              ? "green"
                              : l.status === "usado"
                                ? "blue"
                                : "neutral"
                          }
                          withDot={l.status === "activo"}
                        >
                          {l.status === "activo"
                            ? "Activo"
                            : l.status === "usado"
                              ? "Usado"
                              : "Expirado"}
                        </Badge>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> {l.createdAt}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-slate-500">
                      {l.url}
                    </span>
                    <span className="text-sm font-bold text-sendura-ink">
                      {formatCOP(l.price)}
                    </span>
                    <CopyButton value={l.url} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
