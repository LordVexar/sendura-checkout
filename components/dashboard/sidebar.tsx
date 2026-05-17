"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  MapPin,
  Route,
  Link as LinkIcon,
  ShoppingBag,
  MessageCircle,
  Gauge,
  Settings,
  Sparkles,
  Rocket,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useAppData } from "@/lib/app-data";

const nav = [
  { href: "/dashboard", label: "Resumen", icon: LayoutDashboard },
  { href: "/dashboard/pedidos", label: "Pedidos", icon: Package },
  { href: "/dashboard/cobertura", label: "Cobertura", icon: MapPin },
  { href: "/dashboard/city-router", label: "City Router", icon: Route },
  {
    href: "/dashboard/checkout-manual",
    label: "Checkout manual",
    icon: LinkIcon,
  },
  { href: "/dashboard/shopify", label: "Shopify", icon: ShoppingBag },
  { href: "/dashboard/whatsapp", label: "WhatsApp", icon: MessageCircle },
  { href: "/dashboard/uso", label: "Uso del plan", icon: Gauge },
  {
    href: "/dashboard/configuracion",
    label: "Configuración",
    icon: Settings,
  },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function DashboardSidebar({
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  return (
    <>
      <DesktopSidebar />
      <MobileSidebar open={!!mobileOpen} onClose={onCloseMobile ?? (() => {})} />
    </>
  );
}

function DesktopSidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-[252px] shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
      <div className="flex h-16 items-center px-5">
        <Link href="/dashboard">
          <Logo />
        </Link>
      </div>
      <SidebarBody />
    </aside>
  );
}

function MobileSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  // Cierra al cambiar de ruta
  const pathname = usePathname();
  React.useEffect(() => {
    if (open) onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="absolute inset-y-0 left-0 flex w-[280px] flex-col border-r border-slate-200 bg-white shadow-elevated"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <Link href="/dashboard" onClick={onClose}>
                <Logo />
              </Link>
              <button
                onClick={onClose}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Cerrar menú"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <SidebarBody onItemClick={onClose} />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function SidebarBody({ onItemClick }: { onItemClick?: () => void }) {
  const pathname = usePathname();
  const data = useAppData();

  return (
    <>
      <nav className="flex-1 overflow-y-auto px-3 py-2">
        <div className="px-2 pb-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Operación
        </div>
        <ul className="space-y-0.5">
          {nav.slice(0, 8).map((item) => (
            <NavItem
              key={item.label}
              item={item}
              active={isActive(pathname, item.href)}
              onClick={onItemClick}
            />
          ))}
        </ul>

        <div className="mt-5 px-2 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Sistema
        </div>
        <ul className="space-y-0.5">
          {nav.slice(8).map((item) => (
            <NavItem
              key={item.label}
              item={item}
              active={isActive(pathname, item.href)}
              onClick={onItemClick}
            />
          ))}
        </ul>
      </nav>

      <div className="p-3">
        {data.plan ? <PlanCard data={data} /> : <NoPlanCard />}
      </div>
    </>
  );
}

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(href + "/");
}

function NavItem({
  item,
  active,
  onClick,
}: {
  item: { href: string; label: string; icon: React.ComponentType<{ className?: string }> };
  active: boolean;
  onClick?: () => void;
}) {
  const Icon = item.icon;
  return (
    <li>
      <Link
        href={item.href}
        onClick={onClick}
        className={cn(
          "group relative flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-all",
          active
            ? "bg-sendura-blue/[0.08] text-sendura-blue"
            : "text-slate-600 hover:bg-slate-50 hover:text-sendura-ink",
        )}
      >
        {active && (
          <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-sendura-blue" />
        )}
        <Icon
          className={cn(
            "h-4 w-4 transition-colors",
            active
              ? "text-sendura-blue"
              : "text-slate-400 group-hover:text-slate-600",
          )}
        />
        {item.label}
      </Link>
    </li>
  );
}

function PlanCard({ data }: { data: ReturnType<typeof useAppData> }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-sendura-blue/[0.06] via-white to-cyan-50 p-4">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-sendura-blue to-sendura-cyan text-white">
          <Sparkles className="h-3.5 w-3.5" />
        </span>
        <Badge tone="blue" withDot>
          Plan {data.plan!.name}
        </Badge>
      </div>
      <p className="mt-2.5 text-xs text-slate-600">
        {data.plan!.ordersUsed.toLocaleString("es-CO")} /{" "}
        {data.plan!.ordersIncluded.toLocaleString("es-CO")} pedidos usados
      </p>
      <Link
        href="/dashboard/uso"
        className="mt-2 inline-flex text-xs font-semibold text-sendura-blue hover:underline"
      >
        Ver uso del plan →
      </Link>
    </div>
  );
}

function NoPlanCard() {
  return (
    <Link
      href="/dashboard/onboarding"
      className="block overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-white p-4 transition-colors hover:border-sendura-blue hover:bg-blue-50/30"
    >
      <div className="flex items-center gap-2">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
          <Rocket className="h-3.5 w-3.5" />
        </span>
        <span className="text-xs font-semibold text-sendura-ink">
          Termina tu configuración
        </span>
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Conecta Shopify, configura cobertura y empieza a enrutar pedidos.
      </p>
      <span className="mt-2 inline-flex text-xs font-semibold text-sendura-blue">
        Continuar onboarding →
      </span>
    </Link>
  );
}
