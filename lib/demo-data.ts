// Datos demo. SOLO se exponen al dashboard cuando NEXT_PUBLIC_DEMO_MODE=true.
// Cuentas reales NUNCA deben verlos.

import type { City, Order, ManualLink } from "./mock-data";

export const DEMO_USER = {
  name: "Migue Nunez",
  email: "hola@femsuplementos.co",
  phone: "+57 313 482 5610",
  role: "Admin" as const,
};

export const DEMO_STORE = {
  name: "FEM Suplementos",
  shopDomain: "fem-suplementos.myshopify.com",
  website: "fem-suplementos.com",
  country: "Colombia",
};

export const DEMO_PLAN = {
  id: "growth",
  name: "Growth",
  ordersIncluded: 2500,
  ordersUsed: 1842,
  features: [
    "App Shopify",
    "City Router",
    "Links manuales ilimitados",
    "Guía PDF por WhatsApp",
    "Dashboard avanzado",
    "Soporte prioritario",
  ],
};

export const DEMO_COVERAGE_CITIES: City[] = [
  {
    id: "bog",
    name: "Bogotá DC",
    department: "Bogotá, D.C.",
    route: "sendura-local",
    status: "activa",
    promise: "mismo-dia",
    type: "Sendura Local",
  },
  {
    id: "soa",
    name: "Soacha",
    department: "Cundinamarca",
    route: "sendura-local",
    status: "activa",
    promise: "24h",
    type: "Sendura Local",
  },
  {
    id: "med",
    name: "Medellín",
    department: "Antioquia",
    route: "sendura-local",
    status: "activa",
    promise: "24h",
    type: "Sendura Local",
  },
  {
    id: "env",
    name: "Envigado",
    department: "Antioquia",
    route: "sendura-local",
    status: "activa",
    promise: "24h",
    type: "Sendura Local",
  },
];

export const DEMO_ORDERS: Order[] = [
  {
    id: "98268",
    number: "#98268",
    customer: "María Camila Jaimes",
    city: "Bogotá DC",
    department: "Bogotá, D.C.",
    channel: "Shopify",
    route: "sendura-local",
    paymentStatus: "pagado",
    logisticStatus: "en-preparacion",
    total: 86900,
    guideNumber: "SND-2026-08821",
    createdAt: "Hoy · 09:12",
  },
  {
    id: "98269",
    number: "#98269",
    customer: "Sara Asuad",
    city: "Soacha",
    department: "Cundinamarca",
    channel: "WhatsApp",
    route: "sendura-local",
    paymentStatus: "contraentrega",
    logisticStatus: "en-ruta",
    total: 110000,
    guideNumber: "SND-2026-08822",
    createdAt: "Hoy · 10:24",
  },
  {
    id: "98270",
    number: "#98270",
    customer: "Luis Rodríguez",
    city: "Cali",
    department: "Valle del Cauca",
    channel: "Shopify",
    route: "shopify-nacional",
    paymentStatus: "pagado",
    logisticStatus: "redirigido-shopify",
    total: 120000,
    createdAt: "Hoy · 11:01",
  },
  {
    id: "98271",
    number: "#98271",
    customer: "Valentina Torres",
    city: "Medellín",
    department: "Antioquia",
    channel: "Shopify",
    route: "sendura-local",
    paymentStatus: "pagado",
    logisticStatus: "entregado",
    total: 95000,
    guideNumber: "SND-2026-08815",
    createdAt: "Ayer · 18:42",
  },
  {
    id: "98272",
    number: "#98272",
    customer: "Andrés Pérez",
    city: "Barranquilla",
    department: "Atlántico",
    channel: "Shopify",
    route: "shopify-nacional",
    paymentStatus: "pendiente",
    logisticStatus: "checkout-shopify",
    total: 130000,
    createdAt: "Ayer · 16:18",
  },
];

export const DEMO_MANUAL_LINKS: ManualLink[] = [
  {
    id: "lk1",
    product: "Multivitamínico Femenino · 60 cápsulas",
    price: 89000,
    channel: "WhatsApp",
    status: "activo",
    url: "https://pay.sendura.co/c/8x2k9q",
    createdAt: "Hoy · 09:00",
  },
  {
    id: "lk2",
    product: "Colágeno Premium · 250g",
    price: 124000,
    channel: "SellerChat",
    status: "usado",
    url: "https://pay.sendura.co/c/p1m4r2",
    createdAt: "Ayer · 19:33",
  },
  {
    id: "lk3",
    product: "Kit Belleza Glow · combo x3",
    price: 215000,
    channel: "TikTok",
    status: "expirado",
    url: "https://pay.sendura.co/c/t8s0w1",
    createdAt: "Hace 3 días",
  },
];

export const DEMO_USAGE_HISTORY = [
  { month: "Ene", sendura: 980, shopify: 220 },
  { month: "Feb", sendura: 1120, shopify: 240 },
  { month: "Mar", sendura: 1340, shopify: 280 },
  { month: "Abr", sendura: 1580, shopify: 320 },
  { month: "May", sendura: 1842, shopify: 360 },
];

export const DEMO_SHOPIFY_STATUS = {
  connected: true,
  shopDomain: "fem-suplementos.myshopify.com",
  appInstalled: true,
  appEmbed: true,
  webhooks: true,
  smartButton: true,
};

export const DEMO_WHATSAPP_STATUS = {
  connected: true,
  phone: "+57 313 482 5610",
  templates: 6,
  sentMonth: 1284,
  pdfsSent: 982,
  errors: 3,
};

export const DEMO_STATS = {
  ordersToday: 42,
  senduraToday: 31,
  shopifyToday: 11,
  manualToday: 8,
  whatsappToday: 37,
  duplicatesAvoided: 9,
  estimatedSaving: 1284000,
};
