/**
 * Zustand Store for Audio State Management
 */

import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

import type { AudioConfig } from "@/types";

interface AudioState {
  sounds: Record<string, AudioConfig>;
  setSounds: (sounds: Record<string, AudioConfig>) => void;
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
  sounds: {},
  isLoading: false,
  error: null,
  lastFetched: null,
};

export const useAudioStore = create<AudioState>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        setSounds: (sounds) => set({ sounds }, false, "setSounds"),
        setIsLoading: (isLoading) =>
          set({ isLoading }, false, "setIsLoading"),
        setError: (error) => set({ error }, false, "setError"),
        setLastFetched: (timestamp) =>
          set({ lastFetched: timestamp }, false, "setLastFetched"),
        clearError: () => set({ error: null }, false, "clearError"),
        reset: () => set(initialState, false, "reset"),
      }),
      {
        name: "audio-storage",
        partialize: (state) => ({
          sounds: state.sounds,
          lastFetched: state.lastFetched,
        }),
      }
    ),
    { name: "AudioStore" }
  )
);

