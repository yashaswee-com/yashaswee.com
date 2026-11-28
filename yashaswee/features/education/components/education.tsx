"use client";

import { useEffect } from "react";

import { CldLogoImage } from "@/components/ui/cld-image";
import { EducationItem } from "@/types";
import { getPublicItems } from "@/lib/filtering";
import { SITE } from "@/features/constants";
import { HeadingWithIcon } from "@/components/ui/heading";
import { ContentState } from "@/components/ui/content-state";
import { resolveCollectionData } from "@/lib/state/resolve-data-state";
import { useLocale } from "@/components/providers/locale-provider";
import { DataState } from "@/lib/enums";

import { EDUCATION } from "../data/education";
import { useEducationQuery } from "../hooks/use-education-query";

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

  const {
    items: education,
    state: dataState,
    isFallback,
  } = resolveCollectionData({
    provided: propEducation,
    queryData,
    fallback: EDUCATION,
    isLoading: queryLoading,
    error: queryError,
  });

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

  const contentState =
    publicEducation.length === 0 && dataState === DataState.Available
      ? DataState.Empty
      : dataState;
  if (contentState !== DataState.Available && !isFallback) {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={contentState}
            section={content.sections.education.title}
            onRetry={
              contentState === DataState.Error
                ? () => void refetch()
                : undefined
            }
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
