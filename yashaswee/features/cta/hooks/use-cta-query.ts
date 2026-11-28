/**
 * TanStack Query hooks for CTA data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { withQueryLogging } from "@/lib/state/with-query-logging";
import { isSupabaseBrowserConfigured } from "@/lib/supabase";

import { fetchCta } from "../lib/cta";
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
  return useQuery({
    queryKey: ctaQueryKeys.detail(),
    queryFn: () => withQueryLogging("cta", fetchCta),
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
  return useMutation({
    mutationFn: async () => {
      const item = await withQueryLogging("cta", fetchCta);
      queryClient.setQueryData(ctaQueryKeys.detail(), item);
      return item;
    },
  });
}
