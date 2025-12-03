/**
 * TanStack Query hooks for Statistics data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { Stat } from "@/types";

import { fetchStatistics } from "../lib/statistics";
import { useStatisticsStore } from "../store/statistics-store";

export const statisticsQueryKeys = {
  all: ["statistics"] as const,
  lists: () => [...statisticsQueryKeys.all, "list"] as const,
  list: (filters?: { limit?: number }) =>
    [...statisticsQueryKeys.lists(), filters] as const,
};

interface UseStatisticsQueryOptions {
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch statistics using TanStack Query
 */
export function useStatisticsQuery(options: UseStatisticsQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useStatisticsStore();

  return useQuery({
    queryKey: statisticsQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchStatistics({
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
 * Hook to refetch statistics
 */
export function useRefetchStatistics() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useStatisticsStore();

  return useMutation({
    mutationFn: async (options?: UseStatisticsQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchStatistics(options);
        await queryClient.invalidateQueries({
          queryKey: statisticsQueryKeys.all,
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
