/**
 * TanStack Query hooks for Constants data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { usePortfolioSnapshot } from "@/components/providers/portfolio-content-provider";
import { getContentMode } from "@/lib/config/content-mode";
import { withQueryLogging } from "@/lib/state/with-query-logging";
import { isSupabaseBrowserConfigured } from "@/lib/supabase";

import { fetchConstants } from "../lib/constants";

// Re-export the PersonFromDB type for use in components
export type { PersonFromDB } from "../lib/constants";

export const constantsQueryKeys = {
  all: ["constants"] as const,
  detail: () => [...constantsQueryKeys.all, "detail"] as const,
};

interface UseConstantsQueryOptions {
  enabled?: boolean;
}

/**
 * Hook to fetch constants using TanStack Query
 */
export function useConstantsQuery(options: UseConstantsQueryOptions = {}) {
  const snapshot = usePortfolioSnapshot();
  const { staticContent } = getContentMode();
  return useQuery({
    queryKey: constantsQueryKeys.detail(),
    queryFn: () => withQueryLogging("constants", fetchConstants),
    enabled:
      options.enabled !== false &&
      !staticContent &&
      isSupabaseBrowserConfigured(),
    initialData: snapshot?.constants,
    staleTime: staticContent ? Number.POSITIVE_INFINITY : 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}

/**
 * Hook to refetch constants
 */
export function useRefetchConstants() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const constants = await withQueryLogging("constants", fetchConstants);
      queryClient.setQueryData(constantsQueryKeys.detail(), constants);
      return constants;
    },
  });
}
