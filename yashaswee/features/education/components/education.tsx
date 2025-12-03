"use client";

import { useEffect } from "react";
import React from "react";

import { CldLogoImage } from "@/components/ui/cld-image";
import { EducationItem } from "@/types";
import { getPublicItems } from "@/lib/filtering";
import { SITE } from "@/features/constants";
import { EDUCATION } from "../data/education";
import { useEducationQuery } from "../hooks/use-education-query";
import { useEducationStore } from "../store/education-store";

import { HeadingWithIcon } from "@/components/ui/heading";

export interface EducationProps {
  title?: string;
  filteredData?: EducationItem[];
  gridCols?: string;
}

const Education = ({
  title = "Education",
  filteredData: propEducation,
}: EducationProps) => {
  // Use TanStack Query to fetch education
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
  } = useEducationQuery({
    public: true,
    enabled: !propEducation, // Only fetch if education not provided as props
  });

  // Get items from Zustand store or use props/fallback
  const storeItems = useEducationStore((state) => state.items);
  const education =
    propEducation ||
    queryData ||
    (storeItems.length > 0 ? storeItems : EDUCATION);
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

  // Show loading state
  if (isLoading) {
    return (
      <section className="py-8">
        <div className="container">
          <p className="text-muted-foreground">Loading education...</p>
        </div>
      </section>
    );
  }

  // Don't render if no publicEducation after filtering
  if (!publicEducation || publicEducation.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container">
        <HeadingWithIcon
          icon={SITE.section.education.icon}
          className="mb-8 text-left text-3xl font-semibold"
        >
          {title}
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
