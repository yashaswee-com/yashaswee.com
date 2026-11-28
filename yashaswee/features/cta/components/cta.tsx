"use client";

import { useEffect } from "react";
import { FaDownload } from "react-icons/fa";
import { Check } from "lucide-react";

import { AudioButton } from "@/components/ui/audio-button";
import { TextAnimate } from "@/components/magicui/text-animate";
import { useLocale } from "@/components/providers/locale-provider";
import { Locale } from "@/lib/enums";
import { Loading } from "@/components/ui/loading";

import { CTA } from "../data/cta";
import { useCtaQuery } from "../hooks/use-cta-query";
import { useCtaStore } from "../store/cta-store";

interface CtaComponentProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  buttonIcon?: React.ReactNode;
  items?: string[];
}

const defaultItems = [
  "Easy Integration",
  "24/7 Support",
  "Customizable Design",
  "Scalable Performance",
  "Hundreds of Blocks",
];

const Cta = ({
  title: propTitle,
  description: propDescription,
  buttonText: propButtonText,
  buttonUrl: propButtonUrl,
  buttonIcon: propButtonIcon,
  items: propItems,
}: CtaComponentProps) => {
  const { locale, content } = useLocale();
  // Use TanStack Query to fetch CTA
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
  } = useCtaQuery({
    enabled: !propTitle && !propDescription && !propButtonText, // Only fetch if props not provided
  });

  // Get item from Zustand store or use props/fallback
  const storeItem = useCtaStore((state) => state.item);
  const ctaData = queryData || storeItem || CTA;
  const isLoading = queryLoading && !propTitle;

  // Log query results for debugging
  useEffect(() => {
    if (queryData) {
      console.log("[OK] CTA loaded from Supabase");
    }
    if (queryError) {
      console.error("[ERROR] Error loading CTA from database:", queryError);
    }
  }, [queryData, queryError]);

  // Use props if provided, otherwise use fetched data or fallback
  const localizedCta =
    locale === Locale.English
      ? null
      : {
          title: content.cta.title,
          description: content.cta.description,
          buttonText: content.cta.button,
          items: content.cta.items,
        };
  const title = propTitle || localizedCta?.title || ctaData?.title || CTA.title;
  const description =
    propDescription ||
    localizedCta?.description ||
    ctaData?.description ||
    CTA.description;
  const buttonText =
    propButtonText ||
    localizedCta?.buttonText ||
    ctaData?.buttonText ||
    CTA.buttonText;
  const buttonUrl = propButtonUrl || ctaData?.buttonUrl || CTA.buttonUrl;
  // Ensure buttonIcon is a valid ReactNode (not an empty object from DB)
  const dbButtonIcon =
    ctaData && "buttonIcon" in ctaData ? ctaData.buttonIcon : undefined;
  const isValidButtonIcon =
    dbButtonIcon &&
    (typeof dbButtonIcon !== "object" ||
      (typeof dbButtonIcon === "object" &&
        Object.keys(dbButtonIcon).length > 0));
  const buttonIcon: React.ReactNode = propButtonIcon ||
    (isValidButtonIcon ? (dbButtonIcon as React.ReactNode) : undefined) || (
      <FaDownload className="size-4" />
    );
  const items =
    propItems ||
    localizedCta?.items ||
    ctaData?.items ||
    CTA.items ||
    defaultItems;

  // Show loading state
  if (isLoading) {
    return (
      <section className="py-8">
        <div className="container mx-auto">
          <Loading
            text={`${content.states.loading.replace("{section}", "CTA")}`}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="container mx-auto">
        <div className="flex justify-center">
          <div className="max-w-5xl">
            <div className="flex flex-col items-start justify-between gap-8 rounded-lg bg-muted px-6 py-10 md:flex-row lg:px-20 lg:py-16">
              <div className="md:w-1/2">
                <h4 className="mb-1 text-2xl font-bold md:text-3xl">
                  <TextAnimate animation="blurInUp" by="character" once>
                    {typeof title === "string" ? title : ""}
                  </TextAnimate>
                </h4>
                <p className="text-muted-foreground italic">{description}</p>
                <AudioButton className="mt-6" asChild>
                  <a href={buttonUrl} target="_blank" rel="noopener noreferrer">
                    {buttonText} {buttonIcon}
                  </a>
                </AudioButton>
              </div>
              <div className="md:w-1/3">
                <ul className="flex flex-col space-y-2 text-sm font-medium">
                  {items.map((item, idx) => (
                    <li className="flex items-center" key={idx}>
                      <Check className="mr-4 size-4 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Cta };
