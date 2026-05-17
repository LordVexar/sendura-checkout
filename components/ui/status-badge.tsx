"use client";

import { Badge } from "./badge";
import type { RouteType } from "@/lib/mock-data";

export function RouteBadge({ route }: { route: RouteType }) {
  if (route === "sendura-local") {
    return (
      <Badge tone="cyan" withDot>
        Sendura Local
      </Badge>
    );
  }
  return (
    <Badge tone="purple" withDot>
      Shopify Nacional
    </Badge>
  );
}

export function StatusBadge({
  status,
}: {
  status:
    | "activa"
    | "inactiva"
    | "proximamente"
    | "pagado"
    | "contraentrega"
    | "pendiente"
    | "en-preparacion"
    | "en-ruta"
    | "entregado"
    | "devuelto"
    | "redirigido-shopify"
    | "checkout-shopify";
}) {
  switch (status) {
    case "activa":
      return (
        <Badge tone="green" withDot>
          Activa
        </Badge>
      );
    case "inactiva":
      return <Badge tone="neutral">Inactiva</Badge>;
    case "proximamente":
      return <Badge tone="amber">Próximamente</Badge>;
    case "pagado":
      return (
        <Badge tone="green" withDot>
          Pagado
        </Badge>
      );
    case "contraentrega":
      return <Badge tone="blue">Contraentrega</Badge>;
    case "pendiente":
      return <Badge tone="amber">Pendiente</Badge>;
    case "en-preparacion":
      return <Badge tone="blue">En preparación</Badge>;
    case "en-ruta":
      return (
        <Badge tone="cyan" withDot>
          En ruta
        </Badge>
      );
    case "entregado":
      return (
        <Badge tone="green" withDot>
          Entregado
        </Badge>
      );
    case "devuelto":
      return <Badge tone="red">Devuelto</Badge>;
    case "redirigido-shopify":
      return <Badge tone="purple">Redirigido a Shopify</Badge>;
    case "checkout-shopify":
      return <Badge tone="purple">Checkout Shopify</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
}
