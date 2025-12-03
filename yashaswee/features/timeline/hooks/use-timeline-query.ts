/**
 * TanStack Query hooks for Timeline data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { TimelineEntry } from "@/types";

import { fetchTimelineEntries } from "../lib/timeline";
import { useTimelineStore } from "../store/timeline-store";

export const timelineQueryKeys = {
  all: ["timeline"] as const,
  lists: () => [...timelineQueryKeys.all, "list"] as const,
  list: (filters?: { limit?: number }) =>
    [...timelineQueryKeys.lists(), filters] as const,
};

interface UseTimelineQueryOptions {
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch timeline entries using TanStack Query
 */
export function useTimelineQuery(options: UseTimelineQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useTimelineStore();

  return useQuery({
    queryKey: timelineQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchTimelineEntries({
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
 * Hook to refetch timeline entries
 */
export function useRefetchTimeline() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useTimelineStore();

  return useMutation({
    mutationFn: async (options?: UseTimelineQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchTimelineEntries(options);
        await queryClient.invalidateQueries({
          queryKey: timelineQueryKeys.all,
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
