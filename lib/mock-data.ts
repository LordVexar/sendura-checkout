// Tipos y datos de referencia neutros (no demo). Cualquier cuenta real usa
// estos catálogos para sus dropdowns y validaciones.

export type RouteType = "sendura-local" | "shopify-nacional";

export type CityStatus = "activa" | "inactiva" | "proximamente";

export interface City {
  id: string;
  name: string;
  department: string;
  route: RouteType;
  status: CityStatus;
  promise: "mismo-dia" | "24h" | "24-48h";
  fee?: number;
  type?: "Sendura Local" | "Punto aliado" | "Próximamente";
}

export interface Order {
  id: string;
  number: string;
  customer: string;
  city: string;
  department: string;
  channel: "Shopify" | "WhatsApp" | "SellerChat" | "TikTok" | "Instagram";
  route: RouteType;
  paymentStatus: "pagado" | "contraentrega" | "pendiente";
  logisticStatus:
    | "en-preparacion"
    | "en-ruta"
    | "entregado"
    | "redirigido-shopify"
    | "checkout-shopify"
    | "devuelto";
  total: number;
  guideNumber?: string;
  createdAt: string;
}

export interface ManualLink {
  id: string;
  product: string;
  price: number;
  channel: "WhatsApp" | "SellerChat" | "TikTok" | "Instagram" | "Facebook" | "Otro";
  status: "activo" | "usado" | "expirado";
  url: string;
  createdAt: string;
}

// Catálogos reales (no demo) — usados por dropdowns en cobertura/checkout.
// Las ciudades "Sendura Local" representan la cobertura real de operación.
export const SENDURA_LOCAL_CITY_NAMES = new Set([
  "Bogotá DC",
  "Soacha",
  "Medellín",
  "Envigado",
  "Itagüí",
  "Sabaneta",
  "Bello",
  "Chía",
  "Cajicá",
]);

export const DEPARTMENTS = [
  "Bogotá, D.C.",
  "Cundinamarca",
  "Antioquia",
  "Valle del Cauca",
  "Atlántico",
  "Santander",
  "Bolívar",
  "Boyacá",
  "Caldas",
  "Tolima",
  "Risaralda",
  "Norte de Santander",
];

export const CITIES_BY_DEPT: Record<string, string[]> = {
  "Bogotá, D.C.": ["Bogotá DC"],
  Cundinamarca: ["Soacha", "Chía", "Cajicá", "Zipaquirá", "Mosquera"],
  Antioquia: ["Medellín", "Envigado", "Itagüí", "Sabaneta", "Bello"],
  "Valle del Cauca": ["Cali", "Palmira", "Yumbo", "Buenaventura"],
  Atlántico: ["Barranquilla", "Soledad", "Malambo"],
  Santander: ["Bucaramanga", "Floridablanca", "Girón"],
  Bolívar: ["Cartagena", "Magangué"],
  Boyacá: ["Tunja", "Duitama"],
  Caldas: ["Manizales", "Villamaría"],
  Tolima: ["Ibagué", "Espinal"],
  Risaralda: ["Pereira", "Dosquebradas"],
  "Norte de Santander": ["Cúcuta", "Pamplona"],
};

// Decide la ruta según las ciudades activas que pasemos. Útil tanto en demo
// como en producción.
export function decideRoute(
  department: string,
  city: string,
  activeCities: City[] = [],
): { route: RouteType; reason: string } {
  const local = activeCities.find(
    (c) =>
      c.name === city && c.department === department && c.status === "activa",
  );
  if (local) {
    return {
      route: "sendura-local",
      reason: "El pedido entrará a Sendura por API.",
    };
  }
  return {
    route: "shopify-nacional",
    reason: "El cliente continuará al checkout normal de Shopify.",
  };
}

// Catálogo neutral de planes (precios públicos, sin lock-in a un usuario).
export const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "$199.000",
    period: "/mes",
    description: "Ideal para tiendas iniciando con Sendura.",
    orders: "Hasta 500 pedidos / mes",
    ordersIncluded: 500,
    exceso: "$600 por pedido adicional",
    features: [
      "App Shopify",
      "City Router básico",
      "Links manuales",
      "Guía PDF WhatsApp",
      "Dashboard",
      "Soporte por email",
    ],
    highlighted: false,
  },
  {
    id: "growth",
    name: "Growth",
    price: "$549.000",
    period: "/mes",
    description: "Para tiendas en crecimiento con WhatsApp activo.",
    orders: "Hasta 2.500 pedidos / mes",
    ordersIncluded: 2500,
    exceso: "$520 por pedido adicional",
    features: [
      "Todo lo del plan Starter",
      "City Router avanzado",
      "Links manuales ilimitados",
      "Reportes y analítica",
      "Multi-canal (WhatsApp, TikTok, SellerChat)",
      "Soporte prioritario",
    ],
    highlighted: true,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$1.490.000",
    period: "/mes",
    description: "Para operaciones de alto volumen.",
    orders: "Hasta 10.000 pedidos / mes",
    ordersIncluded: 10000,
    exceso: "$440 por pedido adicional",
    features: [
      "Todo lo del plan Growth",
      "Webhooks personalizados",
      "Reglas avanzadas por canal",
      "Onboarding asistido",
      "Account Manager",
      "Soporte 24/7",
    ],
    highlighted: false,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "A medida",
    period: "",
    description: "Operaciones a gran escala con SLAs.",
    orders: "Pedidos ilimitados",
    ordersIncluded: 999999,
    exceso: "Tarifa negociada",
    features: [
      "SLA dedicado",
      "Integraciones a medida",
      "Implementación on-site",
      "Dashboard white-label",
      "Equipo dedicado",
      "Compliance",
    ],
    highlighted: false,
  },
];
