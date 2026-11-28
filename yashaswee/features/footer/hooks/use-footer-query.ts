/**
 * TanStack Query hooks for Footer data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { isSupabaseBrowserConfigured } from "@/lib/supabase";

import { fetchFooter } from "../lib/footer";
import { useFooterStore } from "../store/footer-store";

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
  const { setSections, setIsLoading, setError, setLastFetched, clearError } =
    useFooterStore();

  return useQuery({
    queryKey: footerQueryKeys.list(),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const sections = await fetchFooter();

        setSections(sections);
        setLastFetched(Date.now());
        setIsLoading(false);

        return sections;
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
 * Hook to refetch footer sections
 */
export function useRefetchFooter() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useFooterStore();

  return useMutation({
    mutationFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const sections = await fetchFooter();
        await queryClient.invalidateQueries({
          queryKey: footerQueryKeys.all,
        });
        return sections;
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
  });
}
