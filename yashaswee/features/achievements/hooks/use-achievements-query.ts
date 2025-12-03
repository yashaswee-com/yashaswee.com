/**
 * TanStack Query hooks for Achievements data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { fetchAchievements } from "../lib/achievements";
import { useAchievementsStore } from "../store/achievements-store";
import type { Achievement } from "@/types";

export const achievementsQueryKeys = {
  all: ["achievements"] as const,
  lists: () => [...achievementsQueryKeys.all, "list"] as const,
  list: (filters?: {
    public?: boolean;
    featured?: boolean;
    limit?: number;
  }) => [...achievementsQueryKeys.lists(), filters] as const,
};

interface UseAchievementsQueryOptions {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch achievements using TanStack Query
 */
export function useAchievementsQuery(options: UseAchievementsQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useAchievementsStore();

  return useQuery({
    queryKey: achievementsQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchAchievements({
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
 * Hook to refetch achievements
 */
export function useRefetchAchievements() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useAchievementsStore();

  return useMutation({
    mutationFn: async (options?: UseAchievementsQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchAchievements(options);
        await queryClient.invalidateQueries({
          queryKey: achievementsQueryKeys.all,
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

