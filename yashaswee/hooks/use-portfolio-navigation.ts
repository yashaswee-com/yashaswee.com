"use client";

import { useQuery } from "@tanstack/react-query";

import {
  decodePortfolioNavigation,
  type PortfolioNavigationSummary,
} from "@/lib/portfolio/types";

export const portfolioNavigationQueryKey = ["portfolio", "navigation"] as const;

async function fetchPortfolioNavigation(): Promise<PortfolioNavigationSummary> {
  const response = await fetch("/api/portfolio/navigation");
  if (!response.ok) {
    throw new Error(`Portfolio navigation request failed (${response.status})`);
  }
  return decodePortfolioNavigation(await response.json());
}

export function usePortfolioNavigation() {
  return useQuery({
    queryKey: portfolioNavigationQueryKey,
    queryFn: fetchPortfolioNavigation,
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    retry: 1,
  });
}
