"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X, ShoppingBag, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

interface Props {
  open: boolean;
  installMode: "external_url" | "oauth";
  externalInstallUrl: string;
  defaultShopDomain?: string;
  planId: string | null;
  onClose: () => void;
  /** El padre decide si se conecta localmente (modo demo) además de redirigir */
  onLocalConnect: (shopDomain: string) => void;
}

function normalizeDomain(input: string) {
  let v = input.trim().toLowerCase();
  v = v.replace(/^https?:\/\//, "");
  v = v.replace(/\/.*$/, "");
  if (!v.includes(".") && v.length > 0) v = `${v}.myshopify.com`;
  return v;
}

function isValidShopify(domain: string) {
  return /^[a-z0-9][a-z0-9-]{1,}[a-z0-9]\.myshopify\.com$/.test(domain);
}

export function ShopifyInstallDialog({
  open,
  installMode,
  externalInstallUrl,
  defaultShopDomain,
  planId,
  onClose,
  onLocalConnect,
}: Props) {
  const toast = useToast();
  const [shop, setShop] = React.useState(defaultShopDomain ?? "");
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (open) setShop(defaultShopDomain ?? "");
  }, [open, defaultShopDomain]);

  function handleConnect() {
    const domain = normalizeDomain(shop);
    if (!isValidShopify(domain)) {
      toast.error(
        "Dominio inválido",
        "Usa el formato mitienda.myshopify.com",
      );
      return;
    }
    setSubmitting(true);
    onLocalConnect(domain);

    if (installMode === "external_url" && externalInstallUrl) {
      // Construir URL final con shop + plan + returnUrl
      try {
        const url = new URL(externalInstallUrl);
        url.searchParams.set("shop", domain);
        if (planId) url.searchParams.set("plan", planId);
        url.searchParams.set(
          "returnUrl",
          `${window.location.origin}/dashboard/shopify`,
        );
        toast.success(
          "Abriendo Shopify",
          "Aprueba el cobro para activar tu plan.",
        );
        // Abrir en la misma pestaña para no perder el flujo OAuth
        window.location.href = url.toString();
      } catch {
        toast.error(
          "No fue posible construir la URL",
          "Revisa NEXT_PUBLIC_SHOPIFY_APP_INSTALL_URL.",
        );
        setSubmitting(false);
      }
      return;
    }

    if (installMode === "oauth") {
      // Redirigimos al route handler que arma la URL OAuth
      window.location.href = `/api/shopify/install?shop=${encodeURIComponent(
        domain,
      )}${planId ? `&plan=${planId}` : ""}`;
      return;
    }

    // Si no hay URL externa, simulamos para que el flujo siga funcionando
    toast.info(
      "Modo simulado",
      "Configura NEXT_PUBLIC_SHOPIFY_APP_INSTALL_URL en producción.",
    );
    setSubmitting(false);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-elevated"
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 rounded-md p-1 text-slate-400 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <ShoppingBag className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-sendura-ink">
                    Conectar Shopify
                  </h3>
                  <p className="text-xs text-slate-500">
                    Te llevamos a Shopify para instalar la app y aprobar el cobro.
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <Input
                  label="Shop domain *"
                  placeholder="mitienda.myshopify.com"
                  value={shop}
                  onChange={(e) => setShop(e.target.value)}
                  hint='Si tu tienda es "mitienda", escríbela completa: mitienda.myshopify.com'
                  autoFocus
                />
              </div>

              {installMode === "external_url" && !externalInstallUrl && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/60 px-3 py-2.5 text-xs text-amber-800">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <div>
                    Falta configurar{" "}
                    <code className="rounded bg-amber-100 px-1 font-mono">
                      NEXT_PUBLIC_SHOPIFY_APP_INSTALL_URL
                    </code>
                    . La conexión funcionará en modo simulado hasta entonces.
                  </div>
                </div>
              )}
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-100 px-6 py-4">
              <Button variant="outline" onClick={onClose}>
                Cancelar
              </Button>
              <Button
                variant="primary"
                onClick={handleConnect}
                loading={submitting}
              >
                <ExternalLink className="h-4 w-4" />
                Conectar
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
