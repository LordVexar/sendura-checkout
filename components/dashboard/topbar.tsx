"use client";

import * as React from "react";
import Link from "next/link";
import {
  Bell,
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAppData } from "@/lib/app-data";
import { initials } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";

interface TopbarProps {
  onOpenMobile?: () => void;
}

export function DashboardTopbar({ onOpenMobile }: TopbarProps) {
  const data = useAppData();
  const today = new Date().toLocaleDateString("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const dateLabel = today.charAt(0).toUpperCase() + today.slice(1);

  const storeName = data.store?.name;
  const userName = data.user?.name ?? "Tu cuenta";
  const userInitials = data.user ? initials(data.user.name) : "TC";
  const systemActive =
    data.shopify.connected && data.cityRouterActive;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/85 px-4 backdrop-blur-md md:px-6">
      <div className="flex min-w-0 items-center gap-2 md:gap-3">
        <button
          onClick={onOpenMobile}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 lg:hidden"
          aria-label="Abrir menú"
        >
          <Menu className="h-4 w-4" />
        </button>
        <Link
          href="/dashboard"
          className="inline-flex items-center lg:hidden"
          aria-label="Inicio del dashboard"
        >
          <Logo showText={false} />
        </Link>

        {storeName ? (
          <button className="hidden min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm transition-colors hover:border-slate-300 lg:inline-flex">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-sendura-blue to-sendura-cyan text-[10px] font-bold text-white">
              {initials(storeName)}
            </span>
            <span className="truncate font-medium text-sendura-ink">
              {storeName}
            </span>
            <Badge
              tone={systemActive ? "green" : "amber"}
              withDot
              className="ml-1 shrink-0"
            >
              {systemActive ? "Sistema activo" : "Sin activar"}
            </Badge>
            {data.isDemo && (
              <Badge tone="purple" className="ml-1 shrink-0">
                <Sparkles className="h-3 w-3" />
                Demo
              </Badge>
            )}
            <ChevronDown className="ml-1 h-4 w-4 shrink-0 text-slate-400" />
          </button>
        ) : (
          <Link
            href="/dashboard/onboarding"
            className="hidden items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white px-3 py-1.5 text-sm transition-colors hover:border-sendura-blue hover:bg-blue-50/30 lg:inline-flex"
          >
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-500">
              <ShoppingBag className="h-3.5 w-3.5" />
            </span>
            <span className="font-medium text-slate-600">Sin tienda</span>
            <span className="ml-1 text-xs font-semibold text-sendura-blue">
              Conectar →
            </span>
          </Link>
        )}
        <span className="hidden truncate text-xs text-slate-500 md:inline">
          {dateLabel}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden h-9 w-72 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm xl:flex">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            placeholder="Buscar pedidos, ciudades, links..."
            className="w-full bg-transparent outline-none placeholder:text-slate-400"
          />
          <kbd className="ml-auto rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-mono text-slate-500">
            ⌘K
          </kbd>
        </div>
        <button
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:border-slate-300"
          aria-label="Notificaciones"
        >
          <Bell className="h-4 w-4" />
          {data.isDemo && (
            <span className="absolute right-2 top-2 inline-block h-1.5 w-1.5 rounded-full bg-sendura-blue" />
          )}
        </button>
        <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white py-1 pl-1 pr-2 hover:border-slate-300 md:pr-3">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-sendura-blue to-sendura-cyan text-[11px] font-bold text-white">
            {userInitials}
          </span>
          <span className="hidden flex-col items-start leading-tight md:flex">
            <span className="text-xs font-semibold text-sendura-ink">
              {userName}
            </span>
            <span className="text-[10px] text-slate-500">
              {data.user?.role ?? "Invitado"}
            </span>
          </span>
          <ChevronDown className="hidden h-4 w-4 text-slate-400 md:block" />
        </button>
      </div>
    </header>
  );
}
