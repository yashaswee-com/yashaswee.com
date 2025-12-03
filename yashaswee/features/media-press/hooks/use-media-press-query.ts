/**
 * TanStack Query hooks for Media Press data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { Post } from "@/types";

import { fetchMediaPress } from "../lib/media-press";
import { useMediaPressStore } from "../store/media-press-store";

export const mediaPressQueryKeys = {
  all: ["media-press"] as const,
  lists: () => [...mediaPressQueryKeys.all, "list"] as const,
  list: (filters?: { public?: boolean; featured?: boolean; limit?: number }) =>
    [...mediaPressQueryKeys.lists(), filters] as const,
};

interface UseMediaPressQueryOptions {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch media press using TanStack Query
 */
export function useMediaPressQuery(options: UseMediaPressQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useMediaPressStore();

  return useQuery({
    queryKey: mediaPressQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchMediaPress({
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
 * Hook to refetch media press
 */
export function useRefetchMediaPress() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useMediaPressStore();

  return useMutation({
    mutationFn: async (options?: UseMediaPressQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchMediaPress(options);
        await queryClient.invalidateQueries({
          queryKey: mediaPressQueryKeys.all,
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
