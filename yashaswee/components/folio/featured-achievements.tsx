"use client";

import { useState, useEffect } from "react";

import { Button } from "@/components/ui/button";
import { useConstantsQuery, SITE as FALLBACK_SITE } from "@/features/constants";
import { useConstantsStore } from "@/features/constants/store/constants-store";
import {
  ACHIEVEMENTS,
  Achievement,
  useAchievementsQuery,
  useAchievementsStore,
} from "@/features/achievements";
import { formatText } from "@/lib/utils";
import { CldImageWrapper } from "@/components/ui/cld-image";
import { config } from "@/lib/config";
import { ContentState } from "@/components/ui/content-state";
import { resolveDataState } from "@/lib/state/resolve-data-state";
import { useLocale } from "@/components/providers/locale-provider";

import { Status, StatusIndicator, StatusLabel } from "../ui/shadcn-io/status";
import { RainbowButton } from "../magicui/rainbow-button";
import { HeadingWithIcon } from "../ui/heading";
import { Confetti } from "../ui/confetti";

interface FeaturedAchievementsProps {
  heading?: string;
  description?: string;
  buttons?: {
    primary: {
      text: string;
      url: string;
    };
  };
  achievements?: Achievement[];
}
// TODO: Add Achievement Number and Year to this Component
const FeaturedAchievements = (props: FeaturedAchievementsProps) => {
  const { content } = useLocale();
  // Fetch constants from database
  const { data: constantsData } = useConstantsQuery();
  const storeSiteConfig = useConstantsStore((state) => state.siteConfig);

  // Use query data, store data, or fallback
  const siteConfig = constantsData?.siteConfig || storeSiteConfig;

  const heading =
    props.heading ||
    content.sections.achievements.title ||
    siteConfig?.section?.featuredPatent?.title ||
    FALLBACK_SITE.section.featuredPatent.title;

  const description =
    props.description ||
    content.sections.achievements.description ||
    siteConfig?.section?.featuredPatent?.description ||
    FALLBACK_SITE.section.featuredPatent.description;

  const buttons =
    props.buttons ||
    siteConfig?.section?.featuredPatent?.buttons ||
    FALLBACK_SITE.section.featuredPatent.buttons;

  const icon =
    siteConfig?.section?.featuredPatent?.icon ||
    FALLBACK_SITE.section.featuredPatent.icon;
  const [showConfetti, setShowConfetti] = useState(false);

  // Use TanStack Query to fetch achievements
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
    refetch,
  } = useAchievementsQuery({
    public: true,
    featured: true,
    enabled: !props.achievements, // Only fetch if achievements not provided as props
  });

  // Get items from Zustand store or use props/fallback
  const storeItems = useAchievementsStore((state) => state.items);
  const achievements =
    props.achievements ??
    (queryData?.length
      ? queryData
      : storeItems.length > 0
        ? storeItems
        : ACHIEVEMENTS);
  const isLoading = queryLoading && !props.achievements;

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log(
        "[OK] Featured achievements loaded from Supabase:",
        queryData.length
      );
    }
    if (queryError) {
      console.error(
        "[ERROR] Error loading featured achievements from database:",
        queryError
      );
    }
  }, [queryData, queryError]);

  const handleCelebrate = () => {
    setShowConfetti(true);
  };

  const dataState = resolveDataState({
    itemCount: achievements.length,
    isLoading,
    error: queryError,
  });
  if (dataState !== "available") {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={dataState}
            section={content.sections.achievements.title}
            onRetry={dataState === "error" ? () => void refetch() : undefined}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="container max-w-6xl">
        <div className="relative grid gap-16 md:grid-cols-2">
          <div className="top-40 h-fit md:sticky">
            <HeadingWithIcon
              icon={icon}
              className="mt-4 mb-6 text-4xl font-semibold md:text-5xl"
            >
              {heading}
            </HeadingWithIcon>
            <p className="font-medium text-muted-foreground md:text-xl">
              {description}
            </p>
            {buttons && (
              <div className="mt-8 flex flex-col gap-4 lg:flex-row">
                <RainbowButton className="gap-2" size="lg" asChild>
                  <a href={buttons.primary.url}>{buttons.primary.text}</a>
                </RainbowButton>
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2"
                  onClick={handleCelebrate}
                >
                  Celebrate
                </Button>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-12 md:gap-20">
            {achievements
              .slice() // avoid mutating the original array
              .sort((a, b) => b.priority - a.priority)
              .filter((a) => a.featured)
              .map((achievement, index) => (
                <div key={index} className="rounded-xl border p-2">
                  <CldImageWrapper
                    src={achievement.image || "https://placehold.co/600x400"}
                    alt={achievement.title}
                    className="aspect-video w-full rounded-xl border border-dashed object-cover object-top"
                    preset="medium"
                  />
                  <div className="p-6">
                    {achievement.status == "Winner" ||
                    achievement.status == "Top 0.2%" ? (
                      <Status status="granted" className="mb-2">
                        <StatusIndicator />
                        <StatusLabel />
                        in
                        <span className="font-normal">{achievement.date}</span>
                      </Status>
                    ) : null}

                    <h3 className="mb-1 text-2xl font-semibold">
                      {achievement.title}
                    </h3>

                    <p className="text-muted-foreground">
                      {formatText(
                        achievement.description,
                        config.textLengths.achievementDescription
                      )}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
      <Confetti
        trigger={showConfetti}
        onComplete={() => setShowConfetti(false)}
      />
    </section>
  );
};

export { FeaturedAchievements };
