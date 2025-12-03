/**
 * TanStack Query hooks for Technology data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { TechnologyItem } from "@/types";

import { fetchTechnologies } from "../lib/technology";
import { useTechnologyStore } from "../store/technology-store";

export const technologyQueryKeys = {
  all: ["technologies"] as const,
  lists: () => [...technologyQueryKeys.all, "list"] as const,
  list: (filters?: { public?: boolean; featured?: boolean; limit?: number }) =>
    [...technologyQueryKeys.lists(), filters] as const,
};

interface UseTechnologyQueryOptions {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch technologies using TanStack Query
 */
export function useTechnologyQuery(options: UseTechnologyQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useTechnologyStore();

  return useQuery({
    queryKey: technologyQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchTechnologies({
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
 * Hook to refetch technologies
 */
export function useRefetchTechnology() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useTechnologyStore();

  return useMutation({
    mutationFn: async (options?: UseTechnologyQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchTechnologies(options);
        await queryClient.invalidateQueries({
          queryKey: technologyQueryKeys.all,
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
