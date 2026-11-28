/**
 * TanStack Query hooks for Constants data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { isSupabaseBrowserConfigured } from "@/lib/supabase";

import { useConstantsStore } from "../store/constants-store";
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
  const {
    setPerson,
    setSiteConfig,
    setIsLoading,
    setError,
    setLastFetched,
    clearError,
  } = useConstantsStore();

  return useQuery({
    queryKey: constantsQueryKeys.detail(),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const { person, siteConfig } = await fetchConstants();

        if (person) {
          setPerson(person);
        }
        if (siteConfig) {
          setSiteConfig(siteConfig);
        }
        setLastFetched(Date.now());
        setIsLoading(false);

        return { person, siteConfig };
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
 * Hook to refetch constants
 */
export function useRefetchConstants() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useConstantsStore();

  return useMutation({
    mutationFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const { person, siteConfig } = await fetchConstants();
        await queryClient.invalidateQueries({
          queryKey: constantsQueryKeys.all,
        });
        return { person, siteConfig };
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
  });
}
