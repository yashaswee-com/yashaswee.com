/**
 * TanStack Query hooks for Badges data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { fetchBadges } from "../lib/badges";
import { useBadgesStore } from "../store/badges-store";
import type { Badge } from "@/types";

export const badgesQueryKeys = {
  all: ["badges"] as const,
  lists: () => [...badgesQueryKeys.all, "list"] as const,
  list: (filters?: {
    limit?: number;
  }) => [...badgesQueryKeys.lists(), filters] as const,
};

interface UseBadgesQueryOptions {
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch badges using TanStack Query
 */
export function useBadgesQuery(options: UseBadgesQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useBadgesStore();

  return useQuery({
    queryKey: badgesQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchBadges({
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
 * Hook to refetch badges
 */
export function useRefetchBadges() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useBadgesStore();

  return useMutation({
    mutationFn: async (options?: UseBadgesQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchBadges(options);
        await queryClient.invalidateQueries({
          queryKey: badgesQueryKeys.all,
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

