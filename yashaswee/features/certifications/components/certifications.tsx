"use client";

import { useEffect } from "react";

import { SITE } from "@/features/constants";
import { CertificationItem } from "@/types";
import { CldLogoImage } from "@/components/ui/cld-image";
import { getPublicItems } from "@/lib/filtering";
import { HeadingWithIcon } from "@/components/ui/heading";

import { CERTIFICATIONS } from "../data/certifications";
import { useCertificationsQuery } from "../hooks/use-certifications-query";
import { useCertificationsStore } from "../store/certifications-store";

export interface CertificationsProps {
  heading?: string;
  description?: string;
  filteredCertifications?: CertificationItem[];
}

const Certifications = ({
  heading = SITE.section.studentOutreach.title,
  description = SITE.section.studentOutreach.description,
  filteredCertifications: propCertifications,
}: CertificationsProps) => {
  // Use TanStack Query to fetch certifications
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
  } = useCertificationsQuery({
    public: true,
    enabled: !propCertifications, // Only fetch if certifications not provided as props
  });

  // Get items from Zustand store or use props/fallback
  const storeItems = useCertificationsStore((state) => state.items);
  const certifications =
    propCertifications ||
    queryData ||
    (storeItems.length > 0 ? storeItems : CERTIFICATIONS);
  const isLoading = queryLoading && !propCertifications;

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

  // Show loading state
  if (isLoading) {
    return (
      <section className="py-8">
        <div className="container">
          <p className="text-muted-foreground">Loading certifications...</p>
        </div>
      </section>
    );
  }

  // Don't render if no certification items after filtering
  if (!publicCertifications || publicCertifications.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container max-w-7xl">
        <HeadingWithIcon
          icon={SITE.section.certifications.icon}
          className="text-3xl font-medium lg:text-4xl"
        >
          {heading}
        </HeadingWithIcon>
        <p className="max-w-lg text-muted-foreground">{description}</p>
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
