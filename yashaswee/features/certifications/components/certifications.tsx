"use client";

import { useEffect } from "react";

import { SITE } from "@/features/constants";
import { CertificationItem } from "@/types";
import { CldLogoImage } from "@/components/ui/cld-image";
import { getPublicItems } from "@/lib/filtering";
import { HeadingWithIcon } from "@/components/ui/heading";
import { ContentState } from "@/components/ui/content-state";
import { resolveCollectionData } from "@/lib/state/resolve-data-state";
import { useLocale } from "@/components/providers/locale-provider";
import { DataState } from "@/lib/enums";

import { CERTIFICATIONS } from "../data/certifications";
import { useCertificationsQuery } from "../hooks/use-certifications-query";

export interface CertificationsProps {
  heading?: string;
  description?: string;
  filteredCertifications?: CertificationItem[];
}

const Certifications = ({
  heading,
  description,
  filteredCertifications: propCertifications,
}: CertificationsProps) => {
  const { content } = useLocale();
  // Use TanStack Query to fetch certifications
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
    refetch,
  } = useCertificationsQuery({
    public: true,
    enabled: !propCertifications, // Only fetch if certifications not provided as props
  });

  const { items: certifications, state: dataState } = resolveCollectionData({
    provided: propCertifications,
    queryData,
    fallback: CERTIFICATIONS,
    isLoading: queryLoading,
    error: queryError,
  });

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log(
        "[OK] Certifications loaded from Supabase:",
        queryData.length
      );
    }
    if (queryError) {
      console.error(
        "[ERROR] Error loading certifications from database:",
        queryError
      );
    }
  }, [queryData, queryError]);

  // Filter certifications using the three-level filtering system
  const publicCertifications = getPublicItems(certifications);

  const contentState =
    publicCertifications.length === 0 && dataState === DataState.Available
      ? DataState.Empty
      : dataState;
  if (
    contentState !== DataState.Available &&
    contentState !== DataState.Stale
  ) {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={contentState}
            section={content.sections.certifications.title}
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
      <div className="container max-w-7xl">
        <HeadingWithIcon
          icon={SITE.section.certifications.icon}
          className="text-3xl font-medium lg:text-4xl"
        >
          {heading ?? content.sections.certifications.title}
        </HeadingWithIcon>
        <p className="max-w-lg text-muted-foreground">
          {description ?? content.sections.certifications.description}
        </p>
        <div className="mt-20 grid gap-9 lg:grid-cols-2">
          {publicCertifications
            .filter((a) => a.featured)
            .sort((a, b) => b.priority - a.priority)
            .map((certificationItem) => (
              <div
                key={certificationItem.id}
                className="flex flex-col justify-between rounded-lg bg-accent"
              >
                <div className="flex justify-between gap-10 border-b">
                  <div className="flex flex-col justify-between gap-14 py-6 pl-4 md:py-10 md:pl-8 lg:justify-normal">
                    <p className="text-xs text-muted-foreground">
                      {certificationItem.title}
                    </p>

                    <h3 className="text-2xl md:text-4xl lg:text-6xl font-semibold">
                      {certificationItem.organization}
                    </h3>
                  </div>
                  <div className="md:1/3 w-2/5 shrink-0 rounded-r-lg border-l">
                    <CldLogoImage
                      src={certificationItem.image}
                      alt={certificationItem.organization}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="p-4 text-muted-foreground md:p-8 italic">
                  {certificationItem.description}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export { Certifications };
