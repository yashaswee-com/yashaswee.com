/**
 * TanStack Query hooks for Audio data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { fetchAudio } from "../lib/audio";
import { useAudioStore } from "../store/audio-store";
import type { AudioConfig } from "@/types";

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
  const {
    setSounds,
    setIsLoading,
    setError,
    setLastFetched,
    clearError,
  } = useAudioStore();

  return useQuery({
    queryKey: audioQueryKeys.list(),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const sounds = await fetchAudio();

        setSounds(sounds);
        setLastFetched(Date.now());
        setIsLoading(false);

        return sounds;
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
 * Hook to refetch audio configurations
 */
export function useRefetchAudio() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useAudioStore();

  return useMutation({
    mutationFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const sounds = await fetchAudio();
        await queryClient.invalidateQueries({
          queryKey: audioQueryKeys.all,
        });
        return sounds;
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
  });
}

