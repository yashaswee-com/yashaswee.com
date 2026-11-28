"use client";

import { useEffect } from "react";

import { Achievement } from "@/types";
import { CldImageWrapper } from "@/components/ui/cld-image";
import { getPublicItems } from "@/lib/filtering";
import { formatText } from "@/lib/utils";
import { config } from "@/lib/config";
import HeroVideoDialog from "@/components/magicui/hero-video-dialog";
import { ContentState } from "@/components/ui/content-state";
import { resolveCollectionData } from "@/lib/state/resolve-data-state";
import { useLocale, interpolate } from "@/components/providers/locale-provider";
import { DataState } from "@/lib/enums";

import { ACHIEVEMENTS } from "../data/achievements";
import { useAchievementsQuery } from "../hooks/use-achievements-query";

export interface AchievementsProps {
  achievements?: Achievement[];
}

// Helper function to check if image URL is valid
const hasValidImage = (image?: string): boolean => {
  return (
    typeof image === "string" &&
    image.trim() !== "" &&
    image !== "null" &&
    image !== "undefined"
  );
};

// Algorithm to layout achievements into alternating rows
const layoutAchievements = (achievements: Achievement[]) => {
  const firstRowAchievements: Achievement[] = [];
  const secondRowAchievements: Achievement[] = [];

  achievements.forEach((achievement) => {
    const hasImage = hasValidImage(achievement.image);
    const isFeatured = achievement.featured === true;

    if (isFeatured && hasImage) {
      // Rule 1: Featured achievements with valid image go to first row
      firstRowAchievements.push(achievement);
    } else if (!isFeatured && !hasImage) {
      // Rule 2: Non-featured achievements without image go to second row
      secondRowAchievements.push(achievement);
    } else if (isFeatured && !hasImage) {
      // Rule 3: Featured achievements without image may go to second row
      secondRowAchievements.push(achievement);
    } else if (!isFeatured && hasImage) {
      // Rule 4: Non-featured achievements with image may go to first row
      firstRowAchievements.push(achievement);
    }
  });

  // Sort by priority
  firstRowAchievements.sort((a, b) => a.priority - b.priority);
  secondRowAchievements.sort((a, b) => a.priority - b.priority);

  return { firstRowAchievements, secondRowAchievements };
};

type RowType =
  | { type: "first"; achievement: Achievement }
  | {
      type: "second";
      achievement1: Achievement;
      achievement2: Achievement | null;
    };

const Achievements = ({
  achievements: propAchievements,
}: AchievementsProps) => {
  const { content } = useLocale();
  // Use TanStack Query to fetch achievements
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
    refetch,
  } = useAchievementsQuery({
    public: true,
    enabled: !propAchievements, // Only fetch if achievements not provided as props
  });

  const {
    items: achievements,
    state: dataState,
    isFallback,
  } = resolveCollectionData({
    provided: propAchievements,
    queryData,
    fallback: ACHIEVEMENTS,
    isLoading: queryLoading,
    error: queryError,
  });

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log("[OK] Achievements loaded from Supabase:", queryData.length);
    }
    if (queryError) {
      console.error(
        "[ERROR] Error loading achievements from database:",
        queryError
      );
    }
  }, [queryData, queryError]);

  // Filter achievements using the three-level filtering system
  const filteredAchievements = getPublicItems(achievements);

  // Show loading state
  const contentState =
    filteredAchievements.length === 0 && dataState === DataState.Available
      ? DataState.Empty
      : dataState;
  if (contentState !== DataState.Available && !isFallback) {
    const section = content.sections.achievements.title;
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={contentState}
            section={section}
            message={interpolate(
              contentState === DataState.Error
                ? content.states.error
                : contentState === DataState.Loading
                  ? content.states.loading
                  : content.states.empty,
              { section }
            )}
            onRetry={
              contentState === DataState.Error
                ? () => void refetch()
                : undefined
            }
            retryLabel={content.states.retry}
          />
        </div>
      </section>
    );
  }

  const { firstRowAchievements, secondRowAchievements } =
    layoutAchievements(filteredAchievements);

  // Create alternating rows
  const rows: RowType[] = [];
  let firstIndex = 0;
  let secondIndex = 0;

  while (
    firstIndex < firstRowAchievements.length ||
    secondIndex < secondRowAchievements.length
  ) {
    if (firstIndex < firstRowAchievements.length) {
      const achievement = firstRowAchievements[firstIndex];
      rows.push({
        type: "first",
        achievement,
      });
      firstIndex++;
    }

    // Add second row (without image, two achievements)
    if (secondIndex < secondRowAchievements.length) {
      const achievement1 = secondRowAchievements[secondIndex];
      const achievement2 =
        secondIndex + 1 < secondRowAchievements.length
          ? secondRowAchievements[secondIndex + 1]
          : null;

      rows.push({
        type: "second",
        achievement1,
        achievement2,
      });
      secondIndex += 2;
    }
  }

  return (
    <section className="py-8">
      <div className="container">
        <div className="mb-24 flex flex-col items-center gap-6">
          {/* <h1 className="text-center text-3xl font-semibold lg:max-w-3xl lg:text-5xl">
           <TextAnimate animation="blurInUp" by="character" once>
            {heading}
          </TextAnimate>
          </h1>
          <p className="text-center text-lg font-medium text-muted-foreground md:max-w-4xl lg:text-xl">
            {description}
          </p> */}
        </div>
        <div className="relative flex justify-center">
          <div className="border-muted2 relative flex w-full flex-col border md:w-1/2 lg:w-full">
            {rows.map((row, index) => (
              <div key={index}>
                {row.type === "first" ? (
                  // First row - single achievement with image
                  <div className="border-muted2 relative flex flex-col border-b border-solid lg:flex-row">
                    <div className="border-muted2 flex flex-col justify-between p-10 lg:w-full">
                      <div>
                        <h2 className="text-xl font-semibold">
                          {formatText(
                            row.achievement.title,
                            config.textLengths.medium
                          )}
                        </h2>
                        <p className="text-muted-foreground mt-2">
                          {formatText(
                            row.achievement.number,
                            config.textLengths.short
                          )}
                        </p>
                        <p className="text-muted-foreground mt-4 italic">
                          {formatText(
                            row.achievement.description,
                            config.textLengths.achievementDescription
                          )}
                        </p>
                      </div>
                      {row.achievement.type === "video" &&
                      row.achievement.thumbnailUrl &&
                      row.achievement.assetUrl ? (
                        <div className="mt-8">
                          <HeroVideoDialog
                            videoSrc={row.achievement.assetUrl}
                            thumbnailSrc={row.achievement.thumbnailUrl}
                            thumbnailAlt={row.achievement.title}
                            animationStyle="from-center"
                            fullScreen={true}
                            closeButtonPosition="outside"
                            className="w-full"
                          />
                        </div>
                      ) : (
                        hasValidImage(
                          row.achievement.thumbnailUrl ||
                            row.achievement.image ||
                            ""
                        ) && (
                          <CldImageWrapper
                            src={
                              row.achievement.thumbnailUrl ||
                              row.achievement.image ||
                              "https://placehold.co/600x400"
                            }
                            alt={row.achievement.title}
                            className="mt-8 aspect-[1.5] h-full w-full object-cover object-top lg:aspect-[2.4]"
                            preset="medium"
                            width={800}
                            height={400}
                          />
                        )
                      )}
                    </div>
                  </div>
                ) : (
                  // Second row - two achievements without images
                  <div className="border-muted2 relative flex flex-col border-b border-solid lg:flex-row">
                    <div className="border-muted2 flex flex-col justify-between border-b border-solid p-10 lg:w-1/2 lg:border-r lg:border-b-0">
                      <div>
                        <h2 className="text-xl font-semibold">
                          {formatText(
                            row.achievement1.title,
                            config.textLengths.medium
                          )}
                        </h2>
                        <p className="text-muted-foreground mt-2">
                          {formatText(
                            row.achievement1.number,
                            config.textLengths.short
                          )}
                        </p>
                        <p className="text-muted-foreground mt-4">
                          {formatText(
                            row.achievement1.description,
                            config.textLengths.achievementDescription
                          )}
                        </p>
                      </div>
                    </div>
                    {row.achievement2 && (
                      <div className="flex flex-col justify-between p-10 lg:w-1/2">
                        <div>
                          <h2 className="text-xl font-semibold">
                            {formatText(
                              row.achievement2.title,
                              config.textLengths.medium
                            )}
                          </h2>
                          <p className="text-muted-foreground mt-2">
                            {formatText(
                              row.achievement2.number,
                              config.textLengths.short
                            )}
                          </p>
                          <p className="text-muted-foreground mt-4">
                            {formatText(
                              row.achievement2.description,
                              config.textLengths.achievementDescription
                            )}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { Achievements };
