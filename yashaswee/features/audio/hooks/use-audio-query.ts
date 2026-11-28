/**
 * TanStack Query hooks for Audio data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { withQueryLogging } from "@/lib/state/with-query-logging";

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
  return useQuery({
    queryKey: audioQueryKeys.list(),
    queryFn: () => withQueryLogging("audio", fetchAudio),
    enabled: options.enabled !== false,
    staleTime: 5 * 60 * 1000, // 5 minutes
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
