/**
 * Zustand Store for Footer State Management
 */

import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

import type { FooterSection } from "@/types";

interface FooterState {
  sections: FooterSection[];
  setSections: (sections: FooterSection[]) => void;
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
  sections: [],
  isLoading: false,
  error: null,
  lastFetched: null,
};

export const useFooterStore = create<FooterState>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        setSections: (sections) => set({ sections }, false, "setSections"),
        setIsLoading: (isLoading) =>
          set({ isLoading }, false, "setIsLoading"),
        setError: (error) => set({ error }, false, "setError"),
        setLastFetched: (timestamp) =>
          set({ lastFetched: timestamp }, false, "setLastFetched"),
        clearError: () => set({ error: null }, false, "clearError"),
        reset: () => set(initialState, false, "reset"),
      }),
      {
        name: "footer-storage",
        partialize: (state) => ({
          sections: state.sections,
          lastFetched: state.lastFetched,
        }),
      }
    ),
    { name: "FooterStore" }
  )
);

