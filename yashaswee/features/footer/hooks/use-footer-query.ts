/**
 * TanStack Query hooks for Footer data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { usePortfolioSnapshot } from "@/components/providers/portfolio-content-provider";
import { getContentMode } from "@/lib/config/content-mode";
import { isSupabaseBrowserConfigured } from "@/lib/supabase";
import { withQueryLogging } from "@/lib/state/with-query-logging";
import type { FooterSection } from "@/types";

import { fetchFooter } from "../lib/footer";
export const footerQueryKeys = {
  all: ["footer"] as const,
  list: () => [...footerQueryKeys.all, "list"] as const,
};

interface UseFooterQueryOptions {
  enabled?: boolean;
}

/**
 * Hook to fetch footer sections using TanStack Query
 */
export function useFooterQuery(options: UseFooterQueryOptions = {}) {
  const snapshot = usePortfolioSnapshot();
  const { staticContent } = getContentMode();
  return useQuery({
    queryKey: footerQueryKeys.list(),
    queryFn: () => withQueryLogging("footer", fetchFooter),
    enabled:
      options.enabled !== false &&
      !staticContent &&
      isSupabaseBrowserConfigured(),
    initialData: snapshot?.collections.footer as FooterSection[] | undefined,
    staleTime: staticContent ? Number.POSITIVE_INFINITY : 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}

/**
 * Hook to refetch footer sections
 */
export function useRefetchFooter() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const sections = await withQueryLogging("footer", fetchFooter);
      queryClient.setQueryData(footerQueryKeys.list(), sections);
      return sections;
    },
  });
}
