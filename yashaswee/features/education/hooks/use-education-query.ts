/**
 * TanStack Query hooks for Education data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { EducationItem } from "@/types";

import { fetchEducation } from "../lib/education";
import { useEducationStore } from "../store/education-store";

export const educationQueryKeys = {
  all: ["education"] as const,
  lists: () => [...educationQueryKeys.all, "list"] as const,
  list: (filters?: { public?: boolean; featured?: boolean; limit?: number }) =>
    [...educationQueryKeys.lists(), filters] as const,
};

interface UseEducationQueryOptions {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch education using TanStack Query
 */
export function useEducationQuery(options: UseEducationQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useEducationStore();

  return useQuery({
    queryKey: educationQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchEducation({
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
 * Hook to refetch education
 */
export function useRefetchEducation() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useEducationStore();

  return useMutation({
    mutationFn: async (options?: UseEducationQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchEducation(options);
        await queryClient.invalidateQueries({
          queryKey: educationQueryKeys.all,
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
