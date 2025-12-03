/**
 * Zustand Store for Constants State Management
 */

import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

import type { SiteConfig } from "@/types";
import type { PersonFromDB } from "../lib/constants";

interface ConstantsState {
  person: PersonFromDB | null;
  setPerson: (person: PersonFromDB) => void;
  siteConfig: SiteConfig | null;
  setSiteConfig: (siteConfig: SiteConfig) => void;
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  error: Error | null;
  setError: (error: Error | null) => void;
  lastFetched: number | null;
  setLastFetched: (timestamp: number) => void;
  clearError: () => void;
  reset: () => void;
}

const initialState = {
  person: null,
  siteConfig: null,
  isLoading: false,
  error: null,
  lastFetched: null,
};

export const useConstantsStore = create<ConstantsState>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        setPerson: (person) => set({ person }, false, "setPerson"),
        setSiteConfig: (siteConfig) =>
          set({ siteConfig }, false, "setSiteConfig"),
        setIsLoading: (isLoading) =>
          set({ isLoading }, false, "setIsLoading"),
        setError: (error) => set({ error }, false, "setError"),
        setLastFetched: (timestamp) =>
          set({ lastFetched: timestamp }, false, "setLastFetched"),
        clearError: () => set({ error: null }, false, "clearError"),
        reset: () => set(initialState, false, "reset"),
      }),
      {
        name: "constants-storage",
        partialize: (state) => ({
          person: state.person,
          siteConfig: state.siteConfig,
          lastFetched: state.lastFetched,
        }),
      }
    ),
    { name: "ConstantsStore" }
  )
);

