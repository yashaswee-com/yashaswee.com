/**
 * Zustand Store for CTA State Management
 */

import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

import type { CtaProps } from "@/types";

interface CtaState {
  item: CtaProps | null;
  setItem: (item: CtaProps) => void;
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
  item: null,
  isLoading: false,
  error: null,
  lastFetched: null,
};

export const useCtaStore = create<CtaState>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        setItem: (item) => set({ item }, false, "setItem"),
        setIsLoading: (isLoading) => set({ isLoading }, false, "setIsLoading"),
        setError: (error) => set({ error }, false, "setError"),
        setLastFetched: (timestamp) =>
          set({ lastFetched: timestamp }, false, "setLastFetched"),
        clearError: () => set({ error: null }, false, "clearError"),
        reset: () => set(initialState, false, "reset"),
      }),
      {
        name: "cta-storage",
        partialize: (state) => ({
          item: state.item,
          lastFetched: state.lastFetched,
        }),
      }
    ),
    { name: "CtaStore" }
  )
);
