/**
 * TanStack Query hooks for Gallery data fetching
 *
 * This module provides React Query hooks for fetching and managing gallery data.
 * All state is managed by React Query - no external store is used.
 */

import { useQuery, useQueryClient } from "@tanstack/react-query";

import { fetchGalleryItems } from "../lib/gallery";

export const galleryQueryKeys = {
  all: ["gallery"] as const,
  lists: () => [...galleryQueryKeys.all, "list"] as const,
  list: (filters?: { public?: boolean; featured?: boolean; limit?: number }) =>
    [...galleryQueryKeys.lists(), filters] as const,
};

interface UseGalleryQueryOptions {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch gallery items using TanStack Query
 *
 * Returns React Query's standard query result with data, isLoading, error, etc.
 * All state is managed by React Query - components should read directly from the query result.
 */
export function useGalleryQuery(options: UseGalleryQueryOptions = {}) {
  return useQuery({
    queryKey: galleryQueryKeys.list(options),
    queryFn: async () => {
      return fetchGalleryItems({
        public: options.public,
        featured: options.featured,
        limit: options.limit,
      });
    },
    enabled: options.enabled !== false,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}

/**
 * Hook to refetch gallery items
 *
 * Returns a function that refetches all gallery queries using React Query's QueryClient.
 * This ensures all components using gallery queries will receive updated data.
 */
export function useRefetchGallery() {
  const queryClient = useQueryClient();

  return () => {
    return queryClient.refetchQueries({
      queryKey: galleryQueryKeys.all,
    });
  };
}
