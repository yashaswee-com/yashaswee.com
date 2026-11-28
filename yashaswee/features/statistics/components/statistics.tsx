"use client";

import { useEffect } from "react";

import { SITE } from "@/features/constants";
import { Stat } from "@/types";
import { CountingNumber } from "@/components/ui/shadcn-io/counting-number";
import { HeadingWithIcon } from "@/components/ui/heading";
import { ContentState } from "@/components/ui/content-state";
import { resolveCollectionData } from "@/lib/state/resolve-data-state";
import { useLocale } from "@/components/providers/locale-provider";
import { DataState } from "@/lib/enums";

import { STATISTICS } from "../data/statistics";
import { useStatisticsQuery } from "../hooks/use-statistics-query";

export interface StatisticsProps {
  heading?: string;
  description?: string;
  stats?: Stat[];
}

const Statistics = ({
  heading,
  description,
  stats: propStats,
}: StatisticsProps) => {
  const { content } = useLocale();
  // Use TanStack Query to fetch statistics
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
    refetch,
  } = useStatisticsQuery({
    enabled: !propStats, // Only fetch if stats not provided as props
  });

  const { items: stats, state: dataState } = resolveCollectionData({
    provided: propStats,
    queryData,
    fallback: STATISTICS,
    isLoading: queryLoading,
    error: queryError,
  });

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

  if (dataState !== DataState.Available && dataState !== DataState.Stale) {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={dataState}
            section={content.sections.statistics.title}
            onRetry={
              dataState === DataState.Error ? () => void refetch() : undefined
            }
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="container">
        <div className="flex flex-col gap-4">
          <HeadingWithIcon
            icon={SITE.section.statistic.icon}
            className="text-2xl font-bold md:text-4xl"
          >
            {heading ?? content.sections.statistics.title}
          </HeadingWithIcon>
          <p>{description ?? content.sections.statistics.description}</p>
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
