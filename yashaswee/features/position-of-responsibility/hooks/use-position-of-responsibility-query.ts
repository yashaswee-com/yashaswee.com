/**
 * TanStack Query hooks for Position of Responsibility data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { PositionOfResponsibilityItem } from "@/types";

import { fetchPositionsOfResponsibility } from "../lib/position-of-responsibility";
import { usePositionOfResponsibilityStore } from "../store/position-of-responsibility-store";

export const positionsOfResponsibilityQueryKeys = {
  all: ["positions-of-responsibility"] as const,
  lists: () => [...positionsOfResponsibilityQueryKeys.all, "list"] as const,
  list: (filters?: { public?: boolean; featured?: boolean; limit?: number }) =>
    [...positionsOfResponsibilityQueryKeys.lists(), filters] as const,
};

interface UsePositionsOfResponsibilityQueryOptions {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch positions using TanStack Query
 */
export function usePositionsOfResponsibilityQuery(
  options: UsePositionsOfResponsibilityQueryOptions = {}
) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    usePositionOfResponsibilityStore();

  return useQuery({
    queryKey: positionsOfResponsibilityQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchPositionsOfResponsibility({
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
 * Hook to refetch positions
 */
export function useRefetchPositionsOfResponsibility() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = usePositionOfResponsibilityStore();

  return useMutation({
    mutationFn: async (options?: UsePositionsOfResponsibilityQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchPositionsOfResponsibility(options);
        await queryClient.invalidateQueries({
          queryKey: positionsOfResponsibilityQueryKeys.all,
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
