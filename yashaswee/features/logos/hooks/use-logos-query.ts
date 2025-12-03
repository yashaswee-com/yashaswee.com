/**
 * TanStack Query hooks for Logos data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { Logo } from "@/types";

import { fetchLogos } from "../lib/logos";
import { useLogosStore } from "../store/logos-store";

export const logosQueryKeys = {
  all: ["logos"] as const,
  lists: () => [...logosQueryKeys.all, "list"] as const,
  list: (filters?: { limit?: number }) =>
    [...logosQueryKeys.lists(), filters] as const,
};

interface UseLogosQueryOptions {
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch logos using TanStack Query
 */
export function useLogosQuery(options: UseLogosQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useLogosStore();

  return useQuery({
    queryKey: logosQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchLogos({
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
 * Hook to refetch logos
 */
export function useRefetchLogos() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useLogosStore();

  return useMutation({
    mutationFn: async (options?: UseLogosQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchLogos(options);
        await queryClient.invalidateQueries({
          queryKey: logosQueryKeys.all,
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
