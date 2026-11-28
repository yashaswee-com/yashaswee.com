"use client";

import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SITE } from "@/features/constants";
import { CldImageWrapper } from "@/components/ui/cld-image";
import { TimelineEntry } from "@/types";
import { LinkPreview } from "@/components/aceternity/link-preview";
import { BlurFade } from "@/components/magicui/blur-fade";
import { HeadingWithIcon } from "@/components/ui/heading";
import { ContentState } from "@/components/ui/content-state";
import { resolveDataState } from "@/lib/state/resolve-data-state";
import { useLocale } from "@/components/providers/locale-provider";

import { TIMELINE_ITEMS } from "../data/timeline";
import { useTimelineQuery } from "../hooks/use-timeline-query";
import { useTimelineStore } from "../store/timeline-store";

export interface TimelineProps {
  title?: string;
  description?: string;
  entries?: TimelineEntry[];
  className?: string;
}

const Timeline = ({
  title,
  description,
  entries: propEntries,
}: TimelineProps) => {
  const { content } = useLocale();
  // Use TanStack Query to fetch timeline entries
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
    refetch,
  } = useTimelineQuery({
    enabled: !propEntries, // Only fetch if entries not provided as props
  });

  // Get items from Zustand store or use props/fallback
  const storeItems = useTimelineStore((state) => state.items);
  const entries =
    propEntries ??
    (queryData?.length
      ? queryData
      : storeItems.length > 0
        ? storeItems
        : TIMELINE_ITEMS);
  const isLoading = queryLoading && !propEntries;

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log(
        "[OK] Timeline entries loaded from Supabase:",
        queryData.length
      );
    }
    if (queryError) {
      console.error(
        "[ERROR] Error loading timeline entries from database:",
        queryError
      );
    }
  }, [queryData, queryError]);

  const dataState = resolveDataState({
    itemCount: entries.length,
    isLoading,
    error: queryError,
  });
  if (dataState !== "available") {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={dataState}
            section="timeline"
            onRetry={dataState === "error" ? () => void refetch() : undefined}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <HeadingWithIcon
            icon={SITE.section.timeline.icon}
            className="mb-4 text-3xl font-bold tracking-tight md:text-5xl"
          >
            {title ?? content.sections.timeline.title}
          </HeadingWithIcon>
          <p className="mb-6 text-base text-muted-foreground md:text-lg">
            {description ?? content.sections.timeline.description}
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-3xl space-y-16 md:mt-24 md:space-y-24">
          {entries.map((entry, index) => (
            <div
              key={index}
              className="relative flex flex-col gap-4 md:flex-row md:gap-16"
            >
              <div className="top-8 flex h-min w-64 shrink-0 items-center gap-4 md:sticky">
                <Badge variant="secondary" className="text-xs">
                  {entry.version}
                </Badge>
                <span className="text-xs font-medium text-muted-foreground">
                  {entry.date}
                </span>
              </div>
              <div className="flex flex-col">
                <h2 className="mb-3 text-lg leading-tight font-bold text-foreground/90 md:text-2xl">
                  {entry.title}
                </h2>
                <p className="text-sm text-muted-foreground md:text-base italic">
                  {entry.description}
                </p>
                {entry.items && entry.items.length > 0 && (
                  <ul className="mt-4 ml-4 space-y-1.5 text-sm text-muted-foreground md:text-base">
                    {entry.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="list-disc">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {entry.image && (
                  <BlurFade
                    duration={2}
                    key={entry.image}
                    delay={index * 0.05}
                    inView
                  >
                    <CldImageWrapper
                      src={entry.image}
                      alt={`${entry.version} visual`}
                      className="mt-8 w-full rounded-lg object-cover"
                      preset="medium"
                      width={800}
                      height={400}
                    />
                  </BlurFade>
                )}
                {entry.button && (
                  <LinkPreview
                    url={entry.button.url}
                    className="mt-4 self-end text-foreground font-semibold italic"
                  >
                    <div className="flex items-center">
                      {entry.button.text}
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </LinkPreview>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Timeline };
