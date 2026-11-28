"use client";

import { useQuery } from "@tanstack/react-query";

import type { ContributionData } from "@/lib/github/fetch";

export function useGitHubContributions(username: string) {
  return useQuery({
    queryKey: ["github", "contributions", username],
    queryFn: async (): Promise<ContributionData> => {
      const response = await fetch(
        `/api/github-contributions?username=${encodeURIComponent(username)}`
      );
      if (!response.ok) {
        throw new Error(`GitHub contributions failed (${response.status})`);
      }
      return response.json();
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 2 * 60 * 60 * 1000,
  });
}
