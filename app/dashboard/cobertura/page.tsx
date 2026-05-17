"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Search,
  Pencil,
  Trash2,
  Power,
  Plus,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Globe2,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { SearchableSelect } from "@/components/ui/searchable-select";
import { Tabs } from "@/components/ui/tabs";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { StatusBadge, RouteBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import {
  DEPARTMENTS,
  CITIES_BY_DEPT,
  decideRoute,
  type City,
} from "@/lib/mock-data";
import { useUserStore } from "@/lib/user-store";
import { useAppData } from "@/lib/app-data";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export default function CoberturaPage() {
  const toast = useToast();
  const data = useAppData();

  // En modo demo usamos data.coverageCities directo (estado local efímero).
  // En modo real escribimos al user-store.
  const addCity = useUserStore((s) => s.addCity);
  const updateCity = useUserStore((s) => s.updateCity);
  const removeCity = useUserStore((s) => s.removeCity);

  const [demoCities, setDemoCities] = React.useState<City[]>(
    data.coverageCities,
  );
  React.useEffect(() => {
    if (data.isDemo) setDemoCities(data.coverageCities);
  }, [data.isDemo, data.coverageCities]);

  const cities = data.isDemo ? demoCities : data.coverageCities;

  const [filter, setFilter] = React.useState<
    "all" | "activa" | "inactiva" | "proximamente"
  >("all");
  const [query, setQuery] = React.useState("");
  const [confirmDelete, setConfirmDelete] = React.useState<City | null>(null);
  const [confirmDisable, setConfirmDisable] = React.useState<City | null>(null);

  const [country] = React.useState("Colombia");
  const [department, setDepartment] = React.useState<string>("");
  const [city, setCity] = React.useState<string>("");
  const [type, setType] = React.useState<
    "Sendura Local" | "Punto aliado" | "Próximamente"
  >("Sendura Local");
  const [promise, setPromise] = React.useState<"mismo-dia" | "24h" | "24-48h">(
    "24h",
  );
  const [fee, setFee] = React.useState<string>("");
  const [activateNow, setActivateNow] = React.useState(true);

  const filteredCities = cities
    .filter((c) => (filter === "all" ? true : c.status === filter))
    .filter(
      (c) =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.department.toLowerCase().includes(query.toLowerCase()),
    );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!department || !city) {
      toast.error("Selecciona departamento y ciudad");
      return;
    }
    if (cities.find((c) => c.name === city && c.department === department)) {
      toast.error("Esta ciudad ya está habilitada");
      return;
    }
    const newCity: City = {
      id: Math.random().toString(36).slice(2),
      name: city,
      department,
      route:
        type === "Próximamente" ? "shopify-nacional" : "sendura-local",
      status: activateNow
        ? type === "Próximamente"
          ? "proximamente"
          : "activa"
        : "inactiva",
      promise,
      fee: fee ? Number(fee) : undefined,
      type,
    };
    if (data.isDemo) {
      setDemoCities((prev) => [newCity, ...prev]);
    } else {
      addCity(newCity);
    }
    toast.success("Ciudad habilitada correctamente", `${city} · ${department}`);
    setDepartment("");
    setCity("");
    setFee("");
  }

  function toggleStatus(c: City) {
    const newStatus = c.status === "activa" ? "inactiva" : "activa";
    if (data.isDemo) {
      setDemoCities((prev) =>
        prev.map((x) =>
          x.id === c.id ? { ...x, status: newStatus as any } : x,
        ),
      );
    } else {
      updateCity(c.id, { status: newStatus as any });
    }
    toast.success(
      c.status === "activa" ? "Ciudad desactivada" : "Ciudad activada",
      c.name,
    );
  }

  function deleteCity(c: City) {
    if (data.isDemo) {
      setDemoCities((prev) => prev.filter((x) => x.id !== c.id));
    } else {
      removeCity(c.id);
    }
    toast.success("Ciudad eliminada", c.name);
  }

  const counts = {
    all: cities.length,
    activa: cities.filter((c) => c.status === "activa").length,
    inactiva: cities.filter((c) => c.status === "inactiva").length,
    proximamente: cities.filter((c) => c.status === "proximamente").length,
  };

  return (
    <div>
      <PageHeader
        title="Cobertura local"
        description="Define qué ciudades serán atendidas por Sendura antes de enviar clientes al checkout."
        badge={
          <Badge tone="cyan" withDot className="ml-2">
            City Router
          </Badge>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {/* Add city card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50/30 p-6 shadow-card"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="flex items-center gap-2 text-base font-semibold text-sendura-ink">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-sendura-blue to-sendura-cyan text-white">
                    <Plus className="h-4 w-4" />
                  </span>
                  Añadir nueva ciudad
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Las ciudades activas serán enrutadas a Sendura Local.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              <SearchableSelect
                label="País"
                value={country}
                options={["Colombia"]}
                onChange={() => {}}
                disabled
              />
              <SearchableSelect
                label="Departamento / Provincia"
                value={department}
                onChange={(v) => {
                  setDepartment(v);
                  setCity("");
                }}
                options={DEPARTMENTS}
                placeholder="Selecciona departamento"
              />
              <SearchableSelect
                label="Ciudad"
                value={city}
                onChange={setCity}
                options={department ? CITIES_BY_DEPT[department] || [] : []}
                placeholder={
                  department
                    ? "Selecciona ciudad"
                    : "Selecciona primero el departamento"
                }
                disabled={!department}
              />

              <div className="md:col-span-3">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Tipo de ruta
                </label>
                <div className="flex flex-wrap gap-2">
                  {(["Sendura Local", "Punto aliado", "Próximamente"] as const).map(
                    (opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setType(opt)}
                        className={cn(
                          "inline-flex min-w-fit items-center justify-center whitespace-nowrap rounded-xl border px-4 py-2.5 text-xs font-medium transition-all",
                          type === opt
                            ? "border-sendura-blue bg-blue-50/60 text-sendura-blue ring-2 ring-sendura-blue/15"
                            : "border-slate-200 bg-white text-slate-600 hover:border-slate-300",
                        )}
                      >
                        {opt}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <SearchableSelect
                label="Promesa de entrega"
                value={
                  promise === "mismo-dia"
                    ? "Mismo día"
                    : promise === "24h"
                      ? "24 horas"
                      : "24-48 horas"
                }
                onChange={(v) =>
                  setPromise(
                    v === "Mismo día"
                      ? "mismo-dia"
                      : v === "24 horas"
                        ? "24h"
                        : "24-48h",
                  )
                }
                options={["Mismo día", "24 horas", "24-48 horas"]}
              />

              <Input
                label="Tarifa local (opcional)"
                placeholder="Ej. 8.000"
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                inputMode="numeric"
                hint="En pesos colombianos"
              />

              <div className="md:col-span-3 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
                <Switch
                  checked={activateNow}
                  onChange={setActivateNow}
                  label="Activar inmediatamente"
                  description="La ciudad empezará a enrutarse a Sendura al guardar"
                />
                <Button type="submit" variant="gradient">
                  <Plus className="h-4 w-4" />
                  Habilitar ciudad
                </Button>
              </div>
            </form>
          </motion.div>

          {/* Coverage list */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
              <div className="flex items-center gap-3">
                <Tabs
                  value={filter}
                  onChange={(v) => setFilter(v as any)}
                  items={[
                    { id: "all", label: "Todas", count: counts.all },
                    { id: "activa", label: "Activas", count: counts.activa },
                    {
                      id: "inactiva",
                      label: "Inactivas",
                      count: counts.inactiva,
                    },
                    {
                      id: "proximamente",
                      label: "Próximamente",
                      count: counts.proximamente,
                    },
                  ]}
                />
              </div>
              <div className="flex h-9 w-72 max-w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar ciudad o departamento..."
                  className="w-full bg-transparent outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {cities.length === 0 ? (
              <div className="p-6">
                <EmptyState
                  icon={<MapPin className="h-5 w-5" />}
                  title="Configura tus primeras ciudades de cobertura"
                  description="Habilita Bogotá, Soacha, Medellín y otras para activar Sendura Local. Las demás ciudades se enrutarán a Shopify."
                  action={
                    <Button
                      variant="gradient"
                      onClick={() => {
                        setDepartment("Bogotá, D.C.");
                        setCity("Bogotá DC");
                      }}
                    >
                      Pre-llenar con Bogotá
                    </Button>
                  }
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 divide-y divide-slate-100 md:grid-cols-2 md:divide-y-0 md:divide-x">
                <AnimatePresence initial={false}>
                  {filteredCities.map((c) => (
                    <motion.div
                      key={c.id}
                      layout
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="group flex items-center justify-between p-4 hover:bg-slate-50/60"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-xl",
                            c.route === "sendura-local"
                              ? "bg-cyan-50 text-cyan-600"
                              : "bg-violet-50 text-violet-600",
                          )}
                        >
                          <MapPin className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-sendura-ink">
                              {c.name}
                            </span>
                            <StatusBadge status={c.status} />
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500">
                            {c.department}
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-1.5">
                            <RouteBadge route={c.route} />
                            {c.type && c.type !== "Sendura Local" && (
                              <Badge tone="neutral">{c.type}</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          title="Editar"
                          className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition-colors hover:bg-slate-50"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          title={
                            c.status === "activa" ? "Desactivar" : "Activar"
                          }
                          onClick={() =>
                            c.status === "activa"
                              ? setConfirmDisable(c)
                              : toggleStatus(c)
                          }
                          className={cn(
                            "rounded-lg border bg-white p-1.5 transition-colors",
                            c.status === "activa"
                              ? "border-amber-200 text-amber-600 hover:bg-amber-50"
                              : "border-emerald-200 text-emerald-600 hover:bg-emerald-50",
                          )}
                        >
                          <Power className="h-3.5 w-3.5" />
                        </button>
                        <button
                          title="Eliminar"
                          onClick={() => setConfirmDelete(c)}
                          className="rounded-lg border border-red-200 bg-white p-1.5 text-red-500 transition-colors hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {filteredCities.length === 0 && (
                  <div className="col-span-2 px-6 py-16 text-center text-sm text-slate-400">
                    No hay ciudades que coincidan con tu búsqueda.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6 lg:sticky lg:top-20 lg:self-start">
          <CityRouterSimulator cities={cities} />
        </div>
      </div>

      <ConfirmDialog
        open={!!confirmDelete}
        title={`¿Eliminar ${confirmDelete?.name}?`}
        description="Esta ciudad dejará de ser enrutada a Sendura. Esta acción no puede deshacerse."
        confirmLabel="Eliminar ciudad"
        onClose={() => setConfirmDelete(null)}
        onConfirm={() => confirmDelete && deleteCity(confirmDelete)}
      />
      <ConfirmDialog
        open={!!confirmDisable}
        title={`¿Desactivar ${confirmDisable?.name}?`}
        description="Los próximos pedidos en esta ciudad pasarán a Shopify Checkout hasta que la reactives."
        confirmLabel="Desactivar"
        tone="primary"
        onClose={() => setConfirmDisable(null)}
        onConfirm={() => confirmDisable && toggleStatus(confirmDisable)}
      />
    </div>
  );
}

function CityRouterSimulator({ cities }: { cities: City[] }) {
  const [dept, setDept] = React.useState<string>("");
  const [city, setCity] = React.useState<string>("");
  const [result, setResult] = React.useState<ReturnType<
    typeof decideRoute
  > | null>(null);

  React.useEffect(() => {
    if (!dept || !city) {
      setResult(null);
      return;
    }
    setResult(decideRoute(dept, city, cities));
  }, [dept, city, cities]);

  return (
    <Card className="overflow-hidden">
      <div className="bg-gradient-to-br from-sendura-blue/[0.06] via-white to-cyan-50/40 p-5">
        <h3 className="flex items-center gap-2 text-base font-semibold text-sendura-ink">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-sendura-blue to-sendura-cyan text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          Simulador City Router
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Selecciona departamento y ciudad para ver a qué ruta se enviará.
        </p>
      </div>
      <div className="space-y-3 p-5">
        <SearchableSelect
          label="Departamento"
          value={dept}
          onChange={(v) => {
            setDept(v);
            setCity("");
          }}
          options={DEPARTMENTS}
          placeholder="Selecciona departamento"
        />
        <SearchableSelect
          label="Ciudad"
          value={city}
          onChange={setCity}
          options={dept ? CITIES_BY_DEPT[dept] || [] : []}
          placeholder="Selecciona ciudad"
          disabled={!dept}
        />
      </div>
      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key={`${dept}-${city}-${result.route}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className={cn(
              "border-t p-5",
              result.route === "sendura-local"
                ? "border-cyan-100 bg-cyan-50/40"
                : "border-violet-100 bg-violet-50/40",
            )}
          >
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "inline-flex h-9 w-9 items-center justify-center rounded-xl",
                  result.route === "sendura-local"
                    ? "bg-white text-cyan-600"
                    : "bg-white text-violet-600",
                )}
              >
                {result.route === "sendura-local" ? (
                  <Sparkles className="h-4 w-4" />
                ) : (
                  <ShoppingBag className="h-4 w-4" />
                )}
              </span>
              <div>
                <div className="text-xs uppercase tracking-wide text-slate-500">
                  Ruta decidida
                </div>
                <div className="text-sm font-semibold text-sendura-ink">
                  {result.route === "sendura-local"
                    ? "Sendura Checkout"
                    : "Shopify Checkout"}
                </div>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">{result.reason}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="border-t border-slate-100 p-5">
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Mini flujo
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2 py-1">
            <Globe2 className="h-3 w-3" /> Cliente
          </span>
          <ArrowRight className="h-3 w-3 text-slate-300" />
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2 py-1">
            <MapPin className="h-3 w-3" /> Ciudad
          </span>
          <ArrowRight className="h-3 w-3 text-slate-300" />
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2 py-1",
              result?.route === "sendura-local"
                ? "bg-cyan-100 text-cyan-700"
                : result?.route === "shopify-nacional"
                  ? "bg-violet-100 text-violet-700"
                  : "bg-slate-100",
            )}
          >
            {result?.route === "sendura-local" ? (
              <Sparkles className="h-3 w-3" />
            ) : (
              <ShoppingBag className="h-3 w-3" />
            )}
            {result?.route === "sendura-local"
              ? "Sendura"
              : result?.route === "shopify-nacional"
                ? "Shopify"
                : "?"}
          </span>
        </div>
      </div>
    </Card>
  );
}
