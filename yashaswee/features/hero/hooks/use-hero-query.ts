/**
 * TanStack Query hooks for Hero data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { HeroItem } from "@/types";

import { fetchHero } from "../lib/hero";
import { useHeroStore } from "../store/hero-store";

export const heroQueryKeys = {
  all: ["hero"] as const,
  lists: () => [...heroQueryKeys.all, "list"] as const,
  list: (filters?: { public?: boolean; featured?: boolean; limit?: number }) =>
    [...heroQueryKeys.lists(), filters] as const,
};

interface UseHeroQueryOptions {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch hero items using TanStack Query
 */
export function useHeroQuery(options: UseHeroQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useHeroStore();

  return useQuery({
    queryKey: heroQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchHero({
          public: options.public,
          featured: options.featured,
          limit: options.limit,
        });

        setItems(items);
        setLastFetched(Date.now());
        setIsLoading(false);

        return items;
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        setError(err);
        setIsLoading(false);
        throw err;
      }
    },
    enabled: options.enabled !== false,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}

/**
 * Hook to refetch hero items
 */
export function useRefetchHero() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useHeroStore();

  return useMutation({
    mutationFn: async (options?: UseHeroQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchHero(options);
        await queryClient.invalidateQueries({
          queryKey: heroQueryKeys.all,
        });
        return items;
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
  });
}
