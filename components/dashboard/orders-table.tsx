"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronRight,
  MoreHorizontal,
  Copy,
  FileText,
  MessageCircle,
} from "lucide-react";
import type { Order } from "@/lib/mock-data";
import { RouteBadge, StatusBadge } from "@/components/ui/status-badge";
import { formatCOP, cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";

interface OrdersTableProps {
  data: Order[];
  compact?: boolean;
}

export function OrdersTable({ data, compact = false }: OrdersTableProps) {
  const toast = useToast();
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-200 bg-slate-50/60">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3">Orden</th>
              <th className="px-5 py-3">Cliente</th>
              <th className="px-5 py-3">Ciudad</th>
              {!compact && <th className="px-5 py-3">Canal</th>}
              <th className="px-5 py-3">Ruta</th>
              <th className="px-5 py-3">Pago</th>
              <th className="px-5 py-3">Logística</th>
              <th className="px-5 py-3 text-right">Total</th>
              <th className="px-5 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {data.map((o, i) => (
              <motion.tr
                key={o.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                className="group border-b border-slate-100 last:border-0 hover:bg-slate-50/60"
              >
                <td className="px-5 py-3.5">
                  <Link
                    href={`/dashboard/pedidos/${o.id}`}
                    className="font-mono text-xs font-semibold text-sendura-ink hover:text-sendura-blue"
                  >
                    {o.number}
                  </Link>
                  <div className="mt-0.5 text-[11px] text-slate-400">
                    {o.createdAt}
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="font-medium text-sendura-ink">
                    {o.customer}
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="text-sendura-ink">{o.city}</div>
                  <div className="text-[11px] text-slate-400">
                    {o.department}
                  </div>
                </td>
                {!compact && (
                  <td className="px-5 py-3.5 text-slate-600">{o.channel}</td>
                )}
                <td className="px-5 py-3.5">
                  <RouteBadge route={o.route} />
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={o.paymentStatus} />
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={o.logisticStatus} />
                </td>
                <td className="px-5 py-3.5 text-right font-semibold text-sendura-ink">
                  {formatCOP(o.total)}
                </td>
                <td className="px-5 py-3.5 text-right">
                  <div className="inline-flex items-center gap-1">
                    {o.guideNumber && (
                      <button
                        onClick={() =>
                          toast.success("Guía reenviada por WhatsApp", o.guideNumber!)
                        }
                        title="Reenviar guía WhatsApp"
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition-colors hover:bg-emerald-50 hover:text-emerald-600"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                      </button>
                    )}
                    {o.guideNumber && (
                      <button
                        onClick={() =>
                          toast.success("Tracking copiado", o.guideNumber!)
                        }
                        title="Copiar tracking"
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition-colors hover:bg-slate-50"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <Link
                      href={`/dashboard/pedidos/${o.id}`}
                      title="Ver detalle"
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition-colors hover:bg-slate-50"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
