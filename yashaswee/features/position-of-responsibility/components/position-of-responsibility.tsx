"use client";

import { useEffect } from "react";

import { CldImageWrapper, CldLogoImage } from "@/components/ui/cld-image";
import { Separator } from "@/components/ui/separator";
import { SITE } from "@/features/constants";
import { PositionOfResponsibilityItem, Metric } from "@/types";
import { CountingNumber } from "@/components/ui/shadcn-io/counting-number";
import { HeadingWithIcon } from "@/components/ui/heading";
import { ContentState } from "@/components/ui/content-state";
import { resolveDataState } from "@/lib/state/resolve-data-state";
import { useLocale } from "@/components/providers/locale-provider";

import { POSITIONS_OF_RESPONSIBILITY } from "../data/position-of-responsibility";
import { usePositionsOfResponsibilityQuery } from "../hooks/use-position-of-responsibility-query";
import { usePositionOfResponsibilityStore } from "../store/position-of-responsibility-store";

export interface PositionOfResponsibilityProps {
  title?: string;
  description?: string;
  positionItems?: PositionOfResponsibilityItem[];
}

const PositionOfResponsibilities = ({
  title,
  description,
  positionItems: propPositionItems,
}: PositionOfResponsibilityProps) => {
  const { content } = useLocale();
  // Use TanStack Query to fetch positions
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
    refetch,
  } = usePositionsOfResponsibilityQuery({
    public: true,
    enabled: !propPositionItems, // Only fetch if positions not provided as props
  });

  // Get items from Zustand store or use props/fallback
  const storeItems = usePositionOfResponsibilityStore((state) => state.items);
  const positionItems =
    propPositionItems ??
    (queryData?.length
      ? queryData
      : storeItems.length > 0
        ? storeItems
        : POSITIONS_OF_RESPONSIBILITY);
  const isLoading = queryLoading && !propPositionItems;

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log(
        "[OK] Positions of responsibility loaded from Supabase:",
        queryData.length
      );
    }
    if (queryError) {
      console.error(
        "[ERROR] Error loading positions from database:",
        queryError
      );
    }
  }, [queryData, queryError]);

  const dataState = resolveDataState({
    itemCount: positionItems.length,
    isLoading,
    error: queryError,
  });
  if (dataState !== "available") {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={dataState}
            section="positions of responsibility"
            onRetry={dataState === "error" ? () => void refetch() : undefined}
          />
        </div>
      </section>
    );
  }

  // Filter and sort once, so we can use the array and its length for separator logic
  const featuredItems = positionItems
    .filter((a) => a.featured)
    .sort((a, b) => b.priority - a.priority);

  return (
    <section className="py-8">
      <div className="container">
        <div className="mb-8 flex flex-col justify-between md:mb-14 md:flex-row md:items-end lg:mb-16">
          <div>
            <HeadingWithIcon
              icon={SITE.section.positionOfResponsibilities.icon}
              className="mb-3 text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6"
            >
              {title ?? content.sections.responsibility.title}
            </HeadingWithIcon>
            <p className="mb-4 text-muted-foreground italic">
              {" "}
              {description ?? content.sections.responsibility.description}
            </p>
          </div>
        </div>
        <div className="mt-20">
          {featuredItems.map((item, idx) => (
            <div key={item.id}>
              <div className="grid gap-16 lg:grid-cols-3 xl:gap-24">
                <div className="flex flex-col gap-10 border-border lg:col-span-2 lg:border-r lg:pr-16 xl:pr-24 sm:flex-row">
                  <CldImageWrapper
                    src={
                      item.image ||
                      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756084444/mentorship-6_fgcv0z.png"
                    }
                    alt={item.author}
                    className="aspect-29/35 h-full w-full max-w-60 rounded-2xl object-cover"
                    preset="medium"
                    width={240}
                    height={350}
                  />
                  <div className="flex h-full flex-col justify-between gap-10">
                    <span className="sm:text-xl italic">
                      {item.content.length > 200
                        ? `${item.content.substring(0, 200)}...`
                        : item.content}
                    </span>
                    <div className="flex items-end gap-6">
                      <div className="flex flex-col gap-1">
                        <p className="text-lg font-semibold text-primary">
                          {item.author}
                        </p>
                        <p className="text-muted-foreground">{item.role}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.organization}
                        </p>
                      </div>
                      <CldLogoImage
                        src={item.logo}
                        alt={`${item.organization} logo`}
                        className="h-16 w-16"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-10 self-center lg:flex-col">
                  {item.metrics.map((metric: Metric) => (
                    <div key={metric.label} className="flex flex-col gap-2">
                      <p className="text-4xl font-medium text-foreground sm:text-6xl">
                        <CountingNumber
                          number={metric.value}
                          inView={true}
                          transition={{ stiffness: 100, damping: 30 }}
                        />
                        <span className="text-muted-foreground text-4xl">
                          {metric.unit}
                        </span>
                      </p>
                      <p className="font-semibold text-primary">
                        {metric.label}
                      </p>
                      <p className="text-muted-foreground">
                        {metric.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              {idx !== featuredItems.length - 1 && (
                <Separator className="my-20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { PositionOfResponsibilities };
