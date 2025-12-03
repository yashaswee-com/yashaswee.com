"use client";

import { useEffect } from "react";

import { SITE } from "@/features/constants";
import { Stat } from "@/types";
import { CountingNumber } from "@/components/ui/shadcn-io/counting-number";
import { HeadingWithIcon } from "@/components/ui/heading";

import { STATISTICS } from "../data/statistics";
import { useStatisticsQuery } from "../hooks/use-statistics-query";
import { useStatisticsStore } from "../store/statistics-store";

export interface StatisticsProps {
  heading?: string;
  description?: string;
  stats?: Stat[];
}

const Statistics = ({
  heading = SITE.section.statistic.title,
  description = SITE.section.statistic.description,
  stats: propStats,
}: StatisticsProps) => {
  // Use TanStack Query to fetch statistics
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
  } = useStatisticsQuery({
    enabled: !propStats, // Only fetch if stats not provided as props
  });

  // Get items from Zustand store or use props/fallback
  const storeItems = useStatisticsStore((state) => state.items);
  const stats =
    propStats || queryData || (storeItems.length > 0 ? storeItems : STATISTICS);
  const isLoading = queryLoading && !propStats;

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log("[OK] Statistics loaded from Supabase:", queryData.length);
    }
    if (queryError) {
      console.error(
        "[ERROR] Error loading statistics from database:",
        queryError
      );
    }
  }, [queryData, queryError]);

  // Show loading state
  if (isLoading) {
    return (
      <section className="py-8">
        <div className="container">
          <p className="text-muted-foreground">Loading statistics...</p>
        </div>
      </section>
    );
  }

  // Don't render if no stats
  if (!stats || stats.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container">
        <div className="flex flex-col gap-4">
          <HeadingWithIcon
            icon={SITE.section.statistic.icon}
            className="text-2xl font-bold md:text-4xl"
          >
            {heading}
          </HeadingWithIcon>
          <p>{description}</p>
        </div>
        <div className="mt-14 grid gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col gap-5">
              <div className="text-6xl font-bold">
                <CountingNumber
                  number={stat.value}
                  inView={true}
                  transition={{ stiffness: 100, damping: 30 }}
                />
                <span className="text-muted-foreground text-5xl">
                  <kbd>{stat.unit}</kbd>
                </span>
              </div>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Statistics };
