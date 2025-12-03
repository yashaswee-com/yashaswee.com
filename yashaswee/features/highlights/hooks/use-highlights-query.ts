/**
 * TanStack Query hooks for Highlights data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { Highlight } from "@/types";

import { fetchHighlights } from "../lib/highlights";
import { useHighlightsStore } from "../store/highlights-store";

export const highlightsQueryKeys = {
  all: ["highlights"] as const,
  lists: () => [...highlightsQueryKeys.all, "list"] as const,
  list: (filters?: { public?: boolean; featured?: boolean; limit?: number }) =>
    [...highlightsQueryKeys.lists(), filters] as const,
};

interface UseHighlightsQueryOptions {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch highlights using TanStack Query
 */
export function useHighlightsQuery(options: UseHighlightsQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useHighlightsStore();

  return useQuery({
    queryKey: highlightsQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchHighlights({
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
 * Hook to refetch highlights
 */
export function useRefetchHighlights() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useHighlightsStore();

  return useMutation({
    mutationFn: async (options?: UseHighlightsQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchHighlights(options);
        await queryClient.invalidateQueries({
          queryKey: highlightsQueryKeys.all,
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
