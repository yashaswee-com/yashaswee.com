import React from "react";

import { CldLogoImage } from "@/components/ui/cld-image";
import { EDUCATION } from "@/data/education";
import { EducationItem } from "@/types";
import { getPublicItems } from "@/lib/filtering";
import { SITE } from "@/data/constants";

import { HeadingWithIcon } from "../ui/heading";

interface EducationProps {
  title?: string;
  filteredData?: EducationItem[];
  gridCols?: string;
}

const Education = ({
  title = "Education",
  filteredData = EDUCATION,
}: EducationProps) => {
  // Filter education using the three-level filtering system
  const publicEducation = getPublicItems(filteredData);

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
