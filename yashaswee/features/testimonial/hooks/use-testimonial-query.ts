/**
 * TanStack Query hooks for Testimonial data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { TestimonialItem } from "@/types";

import { fetchTestimonials } from "../lib/testimonial";
import { useTestimonialStore } from "../store/testimonial-store";

export const testimonialQueryKeys = {
  all: ["testimonials"] as const,
  lists: () => [...testimonialQueryKeys.all, "list"] as const,
  list: (filters?: { public?: boolean; featured?: boolean; limit?: number }) =>
    [...testimonialQueryKeys.lists(), filters] as const,
};

interface UseTestimonialQueryOptions {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch testimonials using TanStack Query
 */
export function useTestimonialQuery(options: UseTestimonialQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useTestimonialStore();

  return useQuery({
    queryKey: testimonialQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchTestimonials({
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
 * Hook to refetch testimonials
 */
export function useRefetchTestimonial() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useTestimonialStore();

  return useMutation({
    mutationFn: async (options?: UseTestimonialQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchTestimonials(options);
        await queryClient.invalidateQueries({
          queryKey: testimonialQueryKeys.all,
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
