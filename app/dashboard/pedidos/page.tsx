"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Filter, Download, Package, Rocket } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { EmptyState } from "@/components/ui/empty-state";
import { OrdersTable } from "@/components/dashboard/orders-table";
import { useAppData } from "@/lib/app-data";

export default function PedidosPage() {
  const data = useAppData();
  const [filter, setFilter] = React.useState<
    "all" | "sendura" | "shopify" | "manual"
  >("all");
  const [query, setQuery] = React.useState("");

  const filtered = data.orders.filter((o) => {
    if (filter === "sendura" && o.route !== "sendura-local") return false;
    if (filter === "shopify" && o.route !== "shopify-nacional") return false;
    if (filter === "manual" && o.channel === "Shopify") return false;
    if (query) {
      const q = query.toLowerCase();
      return (
        o.number.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.city.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const counts = {
    all: data.orders.length,
    sendura: data.orders.filter((o) => o.route === "sendura-local").length,
    shopify: data.orders.filter((o) => o.route === "shopify-nacional").length,
    manual: data.orders.filter((o) => o.channel !== "Shopify").length,
  };

  return (
    <div>
      <PageHeader
        title="Pedidos"
        description="Todos los pedidos enrutados por Sendura Checkout."
        actions={
          <>
            <Button variant="outline" disabled={data.orders.length === 0}>
              <Filter className="h-4 w-4" />
              Filtros avanzados
            </Button>
            <Button variant="primary" disabled={data.orders.length === 0}>
              <Download className="h-4 w-4" />
              Exportar
            </Button>
          </>
        }
      />

      {data.orders.length === 0 ? (
        <EmptyState
          icon={<Package className="h-5 w-5" />}
          title="Todavía no hay pedidos procesados"
          description="Conecta Shopify, configura cobertura y activa el botón Finalizar compra. Los pedidos enrutados aparecerán aquí en tiempo real."
          action={
            <div className="flex flex-wrap gap-2">
              <Link href="/dashboard/onboarding">
                <Button variant="gradient">
                  <Rocket className="h-4 w-4" />
                  Terminar configuración
                </Button>
              </Link>
              <Link href="/dashboard/checkout-manual">
                <Button variant="outline">Crear link manual</Button>
              </Link>
            </div>
          }
        />
      ) : (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <Tabs
              value={filter}
              onChange={(v) => setFilter(v as any)}
              items={[
                { id: "all", label: "Todos", count: counts.all },
                {
                  id: "sendura",
                  label: "Sendura Local",
                  count: counts.sendura,
                },
                {
                  id: "shopify",
                  label: "Shopify Nacional",
                  count: counts.shopify,
                },
                { id: "manual", label: "Multi-canal", count: counts.manual },
              ]}
            />
            <div className="flex h-9 w-80 max-w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por orden, cliente o ciudad..."
                className="w-full bg-transparent outline-none placeholder:text-slate-400"
              />
            </div>
          </div>
          <OrdersTable data={filtered} />
        </>
      )}
    </div>
  );
}
