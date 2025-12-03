/**
 * TanStack Query hooks for Gallery data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { fetchGalleryItems } from "../lib/gallery";
import { useGalleryStore } from "../store/gallery-store";
import type { GalleryItem } from "@/types";

export const galleryQueryKeys = {
  all: ["gallery"] as const,
  lists: () => [...galleryQueryKeys.all, "list"] as const,
  list: (filters?: {
    public?: boolean;
    featured?: boolean;
    limit?: number;
  }) => [...galleryQueryKeys.lists(), filters] as const,
};

interface UseGalleryQueryOptions {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch gallery items using TanStack Query
 */
export function useGalleryQuery(options: UseGalleryQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useGalleryStore();

  return useQuery({
    queryKey: galleryQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchGalleryItems({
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
 * Hook to refetch gallery items
 */
export function useRefetchGallery() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useGalleryStore();

  return useMutation({
    mutationFn: async (options?: UseGalleryQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchGalleryItems(options);
        await queryClient.invalidateQueries({
          queryKey: galleryQueryKeys.all,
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

