/**
 * TanStack Query hooks for CTA data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { isSupabaseBrowserConfigured } from "@/lib/supabase";

import { fetchCta } from "../lib/cta";
import { useCtaStore } from "../store/cta-store";

export const ctaQueryKeys = {
  all: ["cta"] as const,
  detail: () => [...ctaQueryKeys.all, "detail"] as const,
};

interface UseCtaQueryOptions {
  enabled?: boolean;
}

/**
 * Hook to fetch CTA using TanStack Query
 */
export function useCtaQuery(options: UseCtaQueryOptions = {}) {
  const { setItem, setIsLoading, setError, setLastFetched, clearError } =
    useCtaStore();

  return useQuery({
    queryKey: ctaQueryKeys.detail(),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const item = await fetchCta();

        if (item) {
          setItem(item);
          setLastFetched(Date.now());
        }
        setIsLoading(false);

        return item;
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        setError(err);
        setIsLoading(false);
        throw err;
      }
    },
    enabled: options.enabled !== false && isSupabaseBrowserConfigured(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}

/**
 * Hook to refetch CTA
 */
export function useRefetchCta() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useCtaStore();

  return useMutation({
    mutationFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const item = await fetchCta();
        await queryClient.invalidateQueries({
          queryKey: ctaQueryKeys.all,
        });
        return item;
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
  });
}
