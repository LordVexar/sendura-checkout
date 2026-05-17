"use client";

import { IS_DEMO } from "./config";
import { useUserStore } from "./user-store";
import {
  DEMO_USER,
  DEMO_STORE,
  DEMO_PLAN,
  DEMO_COVERAGE_CITIES,
  DEMO_ORDERS,
  DEMO_MANUAL_LINKS,
  DEMO_USAGE_HISTORY,
  DEMO_SHOPIFY_STATUS,
  DEMO_WHATSAPP_STATUS,
  DEMO_STATS,
} from "./demo-data";
import { PRICING_PLANS } from "./mock-data";
import {
  EMPTY_SUBSCRIPTION,
  type Subscription,
} from "./subscription";

export interface AppData {
  isDemo: boolean;
  hydrated: boolean;
  user: { name: string; email: string; phone?: string; role: string } | null;
  store: { name: string; shopDomain?: string } | null;
  plan: {
    id: string;
    name: string;
    ordersIncluded: number;
    ordersUsed: number;
  } | null;
  subscription: Subscription;
  shopify: {
    connected: boolean;
    shopDomain?: string;
    appInstalled: boolean;
    appEmbed: boolean;
    webhooks: boolean;
    smartButton: boolean;
  };
  whatsapp: {
    connected: boolean;
    phone?: string;
    templates: number;
    sentMonth: number;
    pdfsSent: number;
    errors: number;
  };
  cityRouterActive: boolean;
  coverageCities: typeof DEMO_COVERAGE_CITIES;
  orders: typeof DEMO_ORDERS;
  manualLinks: typeof DEMO_MANUAL_LINKS;
  usageHistory: typeof DEMO_USAGE_HISTORY;
  stats: typeof DEMO_STATS;
  onboarding: {
    storeCreated: boolean;
    planSelected: boolean;
    shopifyConnected: boolean;
    coverageConfigured: boolean;
    cityRouterActive: boolean;
    tested: boolean;
  };
  isOnboardingComplete: boolean;
}

function emptyData(hydrated: boolean): AppData {
  return {
    isDemo: false,
    hydrated,
    user: null,
    store: null,
    plan: null,
    subscription: EMPTY_SUBSCRIPTION,
    shopify: {
      connected: false,
      appInstalled: false,
      appEmbed: false,
      webhooks: false,
      smartButton: false,
    },
    whatsapp: {
      connected: false,
      templates: 0,
      sentMonth: 0,
      pdfsSent: 0,
      errors: 0,
    },
    cityRouterActive: false,
    coverageCities: [],
    orders: [],
    manualLinks: [],
    usageHistory: [],
    stats: {
      ordersToday: 0,
      senduraToday: 0,
      shopifyToday: 0,
      manualToday: 0,
      whatsappToday: 0,
      duplicatesAvoided: 0,
      estimatedSaving: 0,
    },
    onboarding: {
      storeCreated: false,
      planSelected: false,
      shopifyConnected: false,
      coverageConfigured: false,
      cityRouterActive: false,
      tested: false,
    },
    isOnboardingComplete: false,
  };
}

export function useAppData(): AppData {
  const state = useUserStore();

  if (IS_DEMO) {
    return {
      isDemo: true,
      hydrated: true,
      user: DEMO_USER,
      store: DEMO_STORE,
      plan: {
        id: DEMO_PLAN.id,
        name: DEMO_PLAN.name,
        ordersIncluded: DEMO_PLAN.ordersIncluded,
        ordersUsed: DEMO_PLAN.ordersUsed,
      },
      subscription: {
        planId: "growth",
        status: "active",
        provider: "shopify-billing",
      },
      shopify: {
        connected: DEMO_SHOPIFY_STATUS.connected,
        shopDomain: DEMO_SHOPIFY_STATUS.shopDomain,
        appInstalled: DEMO_SHOPIFY_STATUS.appInstalled,
        appEmbed: DEMO_SHOPIFY_STATUS.appEmbed,
        webhooks: DEMO_SHOPIFY_STATUS.webhooks,
        smartButton: DEMO_SHOPIFY_STATUS.smartButton,
      },
      whatsapp: DEMO_WHATSAPP_STATUS,
      cityRouterActive: true,
      coverageCities: DEMO_COVERAGE_CITIES,
      orders: DEMO_ORDERS,
      manualLinks: DEMO_MANUAL_LINKS,
      usageHistory: DEMO_USAGE_HISTORY,
      stats: DEMO_STATS,
      onboarding: {
        storeCreated: true,
        planSelected: true,
        shopifyConnected: true,
        coverageConfigured: true,
        cityRouterActive: true,
        tested: true,
      },
      isOnboardingComplete: true,
    };
  }

  if (!state.hydrated) {
    return emptyData(false);
  }

  const planDef = state.planId
    ? PRICING_PLANS.find((p) => p.id === state.planId)
    : null;

  const onboardingComplete = Object.values(state.onboarding).every(Boolean);

  return {
    isDemo: false,
    hydrated: true,
    user: state.user
      ? {
          name: state.user.name,
          email: state.user.email,
          phone: state.user.phone,
          role: state.user.role,
        }
      : null,
    store: state.store
      ? { name: state.store.name, shopDomain: state.store.shopDomain }
      : null,
    plan: planDef
      ? {
          id: planDef.id,
          name: planDef.name,
          ordersIncluded: planDef.ordersIncluded,
          ordersUsed: state.orders.length,
        }
      : null,
    subscription: state.subscription,
    shopify: {
      connected: state.shopifyConnected,
      shopDomain: state.store?.shopDomain,
      appInstalled: state.shopifyConnected,
      appEmbed: state.shopifyConnected,
      webhooks: state.shopifyConnected,
      smartButton: state.shopifyConnected && state.cityRouterActive,
    },
    whatsapp: {
      connected: state.whatsappConnected,
      phone: state.user?.phone,
      templates: state.whatsappConnected ? 4 : 0,
      sentMonth: 0,
      pdfsSent: 0,
      errors: 0,
    },
    cityRouterActive: state.cityRouterActive,
    coverageCities: state.coverageCities,
    orders: state.orders,
    manualLinks: state.manualLinks,
    usageHistory: [],
    stats: {
      ordersToday: 0,
      senduraToday: 0,
      shopifyToday: 0,
      manualToday: 0,
      whatsappToday: 0,
      duplicatesAvoided: 0,
      estimatedSaving: 0,
    },
    onboarding: state.onboarding,
    isOnboardingComplete: onboardingComplete,
  };
}
