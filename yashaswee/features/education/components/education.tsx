"use client";

import { useEffect } from "react";

import { CldLogoImage } from "@/components/ui/cld-image";
import { EducationItem } from "@/types";
import { getPublicItems } from "@/lib/filtering";
import { SITE } from "@/features/constants";
import { HeadingWithIcon } from "@/components/ui/heading";
import { ContentState } from "@/components/ui/content-state";
import { resolveDataState } from "@/lib/state/resolve-data-state";
import { useLocale } from "@/components/providers/locale-provider";

import { EDUCATION } from "../data/education";
import { useEducationQuery } from "../hooks/use-education-query";
import { useEducationStore } from "../store/education-store";

export interface EducationProps {
  title?: string;
  filteredData?: EducationItem[];
  gridCols?: string;
}

const Education = ({ title, filteredData: propEducation }: EducationProps) => {
  const { content } = useLocale();
  // Use TanStack Query to fetch education
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
    refetch,
  } = useEducationQuery({
    public: true,
    enabled: !propEducation, // Only fetch if education not provided as props
  });

  // Get items from Zustand store or use props/fallback
  const storeItems = useEducationStore((state) => state.items);
  const education =
    propEducation ??
    (queryData?.length
      ? queryData
      : storeItems.length > 0
        ? storeItems
        : EDUCATION);
  const isLoading = queryLoading && !propEducation;

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log("[OK] Education loaded from Supabase:", queryData.length);
    }
    if (queryError) {
      console.error(
        "[ERROR] Error loading education from database:",
        queryError
      );
    }
  }, [queryData, queryError]);

  // Filter education using the three-level filtering system
  const publicEducation = getPublicItems(education);

  const dataState = resolveDataState({
    itemCount: publicEducation.length,
    isLoading,
    error: queryError,
  });
  if (dataState !== "available") {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={dataState}
            section={content.sections.education.title}
            onRetry={dataState === "error" ? () => void refetch() : undefined}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="container">
        <HeadingWithIcon
          icon={SITE.section.education.icon}
          className="mb-8 text-left text-3xl font-semibold"
        >
          {title ?? content.sections.education.title}
        </HeadingWithIcon>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {publicEducation.map(
            ({ id, icon, title, description, organization, duration }) => (
              <div
                key={id}
                className="flex min-h-[140px] flex-col items-start rounded-xl border bg-background p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                  <CldLogoImage
                    src={icon}
                    alt={title}
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain rounded-sm"
                  />
                </div>
                <div className="mb-1 text-base font-medium">
                  <span className="text-primary">{title}</span>
                </div>
                <div className="text-xs leading-snug text-muted-foreground italic">
                  {description}
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  <div className="font-medium">{organization}</div>
                  <div>{duration}</div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export { Education };
