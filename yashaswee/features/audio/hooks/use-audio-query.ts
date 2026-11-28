/**
 * TanStack Query hooks for Audio data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { usePortfolioSnapshot } from "@/components/providers/portfolio-content-provider";
import { getContentMode } from "@/lib/config/content-mode";
import { withQueryLogging } from "@/lib/state/with-query-logging";
import { isSupabaseBrowserConfigured } from "@/lib/supabase";

import { fetchAudio } from "../lib/audio";
export const audioQueryKeys = {
  all: ["audio"] as const,
  list: () => [...audioQueryKeys.all, "list"] as const,
};

interface UseAudioQueryOptions {
  enabled?: boolean;
}

/**
 * Hook to fetch audio configurations using TanStack Query
 */
export function useAudioQuery(options: UseAudioQueryOptions = {}) {
  const snapshot = usePortfolioSnapshot();
  const { staticContent } = getContentMode();
  return useQuery({
    queryKey: audioQueryKeys.list(),
    queryFn: () => withQueryLogging("audio", fetchAudio),
    enabled:
      options.enabled !== false &&
      !staticContent &&
      isSupabaseBrowserConfigured(),
    initialData: snapshot?.audio,
    staleTime: staticContent ? Number.POSITIVE_INFINITY : 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}

/**
 * Hook to refetch audio configurations
 */
export function useRefetchAudio() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const sounds = await withQueryLogging("audio", fetchAudio);
      queryClient.setQueryData(audioQueryKeys.list(), sounds);
      return sounds;
    },
  });
}
