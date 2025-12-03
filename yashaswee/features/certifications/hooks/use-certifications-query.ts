/**
 * TanStack Query hooks for Certifications data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { CertificationItem } from "@/types";

import { fetchCertifications } from "../lib/certifications";
import { useCertificationsStore } from "../store/certifications-store";

export const certificationsQueryKeys = {
  all: ["certifications"] as const,
  lists: () => [...certificationsQueryKeys.all, "list"] as const,
  list: (filters?: { public?: boolean; featured?: boolean; limit?: number }) =>
    [...certificationsQueryKeys.lists(), filters] as const,
};

interface UseCertificationsQueryOptions {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch certifications using TanStack Query
 */
export function useCertificationsQuery(
  options: UseCertificationsQueryOptions = {}
) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useCertificationsStore();

  return useQuery({
    queryKey: certificationsQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchCertifications({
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
 * Hook to refetch certifications
 */
export function useRefetchCertifications() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useCertificationsStore();

  return useMutation({
    mutationFn: async (options?: UseCertificationsQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchCertifications(options);
        await queryClient.invalidateQueries({
          queryKey: certificationsQueryKeys.all,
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
