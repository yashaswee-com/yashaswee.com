"use client";

import { useQuery } from "@tanstack/react-query";

import type { ContributionData } from "@/lib/github/fetch";

export function decodeContributionData(value: unknown): ContributionData {
  if (typeof value !== "object" || value === null) {
    throw new TypeError("Invalid GitHub contribution response");
  }
  const data = value as Record<string, unknown>;
  if (!isYearsShape(data.years) || !isContributionsShape(data.contributions)) {
    throw new TypeError("Invalid GitHub contribution response");
  }
  return value as ContributionData;
}

function isYearsShape(value: unknown): boolean {
  return (
    (Array.isArray(value) && value.every(isYear)) ||
    (isRecord(value) && Object.values(value).every(isYear))
  );
}

function isYear(value: unknown): boolean {
  if (!isRecord(value)) return false;
  return (
    typeof value.year === "string" &&
    typeof value.total === "number" &&
    isRecord(value.range)
  );
}

function isContributionsShape(value: unknown): boolean {
  return Array.isArray(value)
    ? value.every(isContribution)
    : isRecord(value) && JSON.stringify(value).length < 2_000_000;
}

function isContribution(value: unknown): boolean {
  if (!isRecord(value)) return false;
  return (
    typeof value.date === "string" &&
    typeof value.count === "number" &&
    typeof value.color === "string"
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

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
      return decodeContributionData(await response.json());
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 2 * 60 * 60 * 1000,
  });
}
