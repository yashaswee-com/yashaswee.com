"use client";

import { createContext, useContext } from "react";

import type { PortfolioSnapshot } from "@/lib/content/portfolio-snapshot";

const PortfolioContentContext = createContext<PortfolioSnapshot | undefined>(
  undefined
);

export function PortfolioContentProvider({
  snapshot,
  children,
}: {
  snapshot?: PortfolioSnapshot;
  children: React.ReactNode;
}) {
  return (
    <PortfolioContentContext.Provider value={snapshot}>
      {children}
    </PortfolioContentContext.Provider>
  );
}

export function usePortfolioSnapshot() {
  return useContext(PortfolioContentContext);
}

export function filterSnapshotCollection<Item>(
  items: Item[],
  options: object
): Item[] {
  const filters = options as {
    public?: boolean;
    featured?: boolean;
    status?: string;
    limit?: number;
  };
  let filtered = items.filter((item) => {
    const record = item as Record<string, unknown>;
    return (
      (filters.public === undefined || record.public === filters.public) &&
      (filters.featured === undefined ||
        record.featured === filters.featured) &&
      (filters.status === undefined || record.status === filters.status)
    );
  });

  if (filters.limit !== undefined) {
    filtered = filtered.slice(0, filters.limit);
  }
  return filtered;
}
