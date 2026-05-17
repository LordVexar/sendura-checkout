"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { City, Order, ManualLink } from "./mock-data";
import {
  EMPTY_SUBSCRIPTION,
  type Subscription,
  type SubscriptionStatus,
} from "./subscription";

export interface OnboardingProgress {
  storeCreated: boolean;
  planSelected: boolean;
  shopifyConnected: boolean;
  coverageConfigured: boolean;
  cityRouterActive: boolean;
  tested: boolean;
}

export interface RealStore {
  name: string;
  shopDomain?: string;
  website?: string;
  storeType: "shopify" | "whatsapp" | "ambos";
}

export interface RealUser {
  name: string;
  email: string;
  phone?: string;
  role: "Admin";
}

export interface UserState {
  user: RealUser | null;
  store: RealStore | null;
  planId: "starter" | "growth" | "pro" | "enterprise" | null;
  subscription: Subscription;
  shopifyConnected: boolean;
  whatsappConnected: boolean;
  cityRouterActive: boolean;
  coverageCities: City[];
  orders: Order[];
  manualLinks: ManualLink[];
  onboarding: OnboardingProgress;
  hydrated: boolean;
}

interface UserActions {
  registerUser: (input: {
    name: string;
    email: string;
    phone?: string;
    storeName: string;
    storeType: "shopify" | "whatsapp" | "ambos";
  }) => void;
  selectPlan: (id: NonNullable<UserState["planId"]>) => void;
  setSubscriptionStatus: (status: SubscriptionStatus) => void;
  connectShopify: (domain?: string) => void;
  connectWhatsapp: () => void;
  setCityRouterActive: (active: boolean) => void;
  addCity: (city: City) => void;
  updateCity: (id: string, patch: Partial<City>) => void;
  removeCity: (id: string) => void;
  addManualLink: (link: ManualLink) => void;
  removeManualLink: (id: string) => void;
  setOnboardingStep: (key: keyof OnboardingProgress, value: boolean) => void;
  resetAccount: () => void;
  markHydrated: () => void;
}

const initialOnboarding: OnboardingProgress = {
  storeCreated: false,
  planSelected: false,
  shopifyConnected: false,
  coverageConfigured: false,
  cityRouterActive: false,
  tested: false,
};

export const useUserStore = create<UserState & UserActions>()(
  persist(
    (set) => ({
      user: null,
      store: null,
      planId: null,
      subscription: EMPTY_SUBSCRIPTION,
      shopifyConnected: false,
      whatsappConnected: false,
      cityRouterActive: false,
      coverageCities: [],
      orders: [],
      manualLinks: [],
      onboarding: initialOnboarding,
      hydrated: false,

      registerUser: (input) =>
        set(() => ({
          user: {
            name: input.name,
            email: input.email,
            phone: input.phone,
            role: "Admin",
          },
          store: {
            name: input.storeName,
            storeType: input.storeType,
          },
          onboarding: { ...initialOnboarding, storeCreated: true },
        })),

      selectPlan: (id) =>
        set((s) => ({
          planId: id,
          subscription: {
            ...s.subscription,
            planId: id,
            status: s.shopifyConnected
              ? "pending_payment_approval"
              : "pending_shopify_connection",
            provider: "shopify-billing",
          },
          onboarding: { ...s.onboarding, planSelected: true },
        })),

      setSubscriptionStatus: (status) =>
        set((s) => ({
          subscription: { ...s.subscription, status },
        })),

      connectShopify: (domain) =>
        set((s) => ({
          shopifyConnected: true,
          store: s.store
            ? { ...s.store, shopDomain: domain ?? s.store.shopDomain }
            : null,
          subscription:
            s.subscription.status === "pending_shopify_connection" ||
            s.subscription.status === "selected"
              ? { ...s.subscription, status: "pending_payment_approval" }
              : s.subscription,
          onboarding: { ...s.onboarding, shopifyConnected: true },
        })),

      connectWhatsapp: () =>
        set(() => ({
          whatsappConnected: true,
        })),

      setCityRouterActive: (active) =>
        set((s) => ({
          cityRouterActive: active,
          onboarding: {
            ...s.onboarding,
            cityRouterActive: active || s.onboarding.cityRouterActive,
          },
        })),

      addCity: (city) =>
        set((s) => ({
          coverageCities: [city, ...s.coverageCities],
          onboarding: { ...s.onboarding, coverageConfigured: true },
        })),

      updateCity: (id, patch) =>
        set((s) => ({
          coverageCities: s.coverageCities.map((c) =>
            c.id === id ? { ...c, ...patch } : c,
          ),
        })),

      removeCity: (id) =>
        set((s) => ({
          coverageCities: s.coverageCities.filter((c) => c.id !== id),
        })),

      addManualLink: (link) =>
        set((s) => ({
          manualLinks: [link, ...s.manualLinks],
        })),

      removeManualLink: (id) =>
        set((s) => ({
          manualLinks: s.manualLinks.filter((l) => l.id !== id),
        })),

      setOnboardingStep: (key, value) =>
        set((s) => ({
          onboarding: { ...s.onboarding, [key]: value },
        })),

      resetAccount: () =>
        set(() => ({
          user: null,
          store: null,
          planId: null,
          subscription: EMPTY_SUBSCRIPTION,
          shopifyConnected: false,
          whatsappConnected: false,
          cityRouterActive: false,
          coverageCities: [],
          orders: [],
          manualLinks: [],
          onboarding: initialOnboarding,
        })),

      markHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "sendura-user-state",
      onRehydrateStorage: () => (state) => {
        state?.markHydrated();
      },
    },
  ),
);
