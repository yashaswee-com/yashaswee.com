import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export interface CollectionStoreState<Item> {
  items: Item[];
  setItems: (items: Item[]) => void;
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  error: Error | null;
  setError: (error: Error | null) => void;
  lastFetched: number | null;
  setLastFetched: (timestamp: number) => void;
  clearError: () => void;
  reset: () => void;
}

export function createCollectionStore<Item>(resource: string) {
  const initialState = {
    items: [] as Item[],
    isLoading: false,
    error: null as Error | null,
    lastFetched: null as number | null,
  };

  return create<CollectionStoreState<Item>>()(
    devtools(
      persist(
        (set) => ({
          ...initialState,
          setItems: (items) => set({ items }, false, `${resource}/setItems`),
          setIsLoading: (isLoading) =>
            set({ isLoading }, false, `${resource}/setIsLoading`),
          setError: (error) => set({ error }, false, `${resource}/setError`),
          setLastFetched: (lastFetched) =>
            set({ lastFetched }, false, `${resource}/setLastFetched`),
          clearError: () =>
            set({ error: null }, false, `${resource}/clearError`),
          reset: () => set(initialState, false, `${resource}/reset`),
        }),
        {
          name: `${resource}-storage`,
          partialize: (state) => ({
            items: state.items,
            lastFetched: state.lastFetched,
          }),
        }
      ),
      { name: `${resource}-store` }
    )
  );
}
