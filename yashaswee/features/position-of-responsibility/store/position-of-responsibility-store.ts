/**
 * Zustand Store for Position of Responsibility State Management
 */

import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

import type { PositionOfResponsibilityItem } from "@/types";

interface PositionOfResponsibilityState {
  items: PositionOfResponsibilityItem[];
  setItems: (items: PositionOfResponsibilityItem[]) => void;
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
  items: [],
  isLoading: false,
  error: null,
  lastFetched: null,
};

export const usePositionOfResponsibilityStore =
  create<PositionOfResponsibilityState>()(
    devtools(
      persist(
        (set) => ({
          ...initialState,
          setItems: (items) => set({ items }, false, "setItems"),
          setIsLoading: (isLoading) =>
            set({ isLoading }, false, "setIsLoading"),
          setError: (error) => set({ error }, false, "setError"),
          setLastFetched: (timestamp) =>
            set({ lastFetched: timestamp }, false, "setLastFetched"),
          clearError: () => set({ error: null }, false, "clearError"),
          reset: () => set(initialState, false, "reset"),
        }),
        {
          name: "position-of-responsibility-storage",
          partialize: (state) => ({
            items: state.items,
            lastFetched: state.lastFetched,
          }),
        }
      ),
      { name: "PositionOfResponsibilityStore" }
    )
  );
