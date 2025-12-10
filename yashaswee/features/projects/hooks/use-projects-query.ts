/**
 * TanStack Query hooks for Projects data fetching
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { Project } from "@/types";

import { fetchProjects } from "../lib/projects";
import { useProjectsStore } from "../store/projects-store";

export const projectsQueryKeys = {
  all: ["projects"] as const,
  lists: () => [...projectsQueryKeys.all, "list"] as const,
  list: (filters?: {
    public?: boolean;
    featured?: boolean;
    limit?: number;
    status?: "Live" | "Development";
  }) => [...projectsQueryKeys.lists(), filters] as const,
};

interface UseProjectsQueryOptions {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  enabled?: boolean;
  status?: "Live" | "Development";
}

/**
 * Hook to fetch projects using TanStack Query
 */
export function useProjectsQuery(options: UseProjectsQueryOptions = {}) {
  const { setItems, setIsLoading, setError, setLastFetched, clearError } =
    useProjectsStore();

  return useQuery({
    queryKey: projectsQueryKeys.list(options),
    queryFn: async () => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchProjects({
          public: options.public,
          featured: options.featured,
          limit: options.limit,
          status: options.status,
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
 * Hook to refetch projects
 */
export function useRefetchProjects() {
  const queryClient = useQueryClient();
  const { setIsLoading, clearError } = useProjectsStore();

  return useMutation({
    mutationFn: async (options?: UseProjectsQueryOptions) => {
      setIsLoading(true);
      clearError();

      try {
        const items = await fetchProjects(options);
        await queryClient.invalidateQueries({
          queryKey: projectsQueryKeys.all,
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
