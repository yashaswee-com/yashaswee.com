/**
 * TanStack Query hooks for FAQs data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { FaqItem } from "@/types";

import { fetchFaqs } from "../lib/faqs";
import { useFaqsStore } from "../store/faqs-store";

export const faqsQueryKeys = {
  all: ["faqs"] as const,
  lists: () => [...faqsQueryKeys.all, "list"] as const,
  list: (filters?: { limit?: number }) =>
    [...faqsQueryKeys.lists(), filters] as const,
};

interface UseFaqsQueryOptions {
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook to fetch FAQs using TanStack Query
 */
export function useFaqsQuery(options: UseFaqsQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useFaqsStore();

  return useQuery({
    queryKey: faqsQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchFaqs({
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
 * Hook to refetch FAQs
 */
export function useRefetchFaqs() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useFaqsStore();

  return useMutation({
    mutationFn: async (options?: UseFaqsQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchFaqs(options);
        await queryClient.invalidateQueries({
          queryKey: faqsQueryKeys.all,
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
