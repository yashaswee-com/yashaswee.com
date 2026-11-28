"use client";

import { useEffect } from "react";
import AutoScroll from "embla-carousel-auto-scroll";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { SITE } from "@/features/constants";
import { CldLogoImage } from "@/components/ui/cld-image";
import type { Badge } from "@/types";
import { HeadingWithIcon } from "@/components/ui/heading";
import { ContentState } from "@/components/ui/content-state";
import { resolveDataState } from "@/lib/state/resolve-data-state";
import { useLocale } from "@/components/providers/locale-provider";

import { BADGES } from "../data/badges";
import { useBadgesQuery } from "../hooks/use-badges-query";
import { useBadgesStore } from "../store/badges-store";

export interface BadgesProps {
  heading?: string;
  badges?: Badge[];
  className?: string;
}

const Badges = ({ heading, badges: propBadges }: BadgesProps) => {
  const { content } = useLocale();
  // Use TanStack Query to fetch badges
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
    refetch,
  } = useBadgesQuery({
    enabled: !propBadges, // Only fetch if badges not provided as props
  });

  // Get items from Zustand store or use props/fallback
  const storeItems = useBadgesStore((state) => state.items);
  const badges =
    propBadges || queryData || (storeItems.length > 0 ? storeItems : BADGES);
  const isLoading = queryLoading && !propBadges;

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log("[OK] Badges loaded from Supabase:", queryData.length);
    }
    if (queryError) {
      console.error("[ERROR] Error loading badges from database:", queryError);
    }
  }, [queryData, queryError]);

  const dataState = resolveDataState({
    itemCount: badges.length,
    isLoading,
    error: queryError,
  });
  if (dataState !== "available") {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={dataState}
            section="badges"
            onRetry={dataState === "error" ? () => void refetch() : undefined}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="container flex flex-col items-center text-center">
        <HeadingWithIcon
          icon={SITE.section.badges.icon}
          className="text-2xl font-bold italic text-pretty lg:text-4xl"
        >
          {heading ?? content.sections.badges.title}
        </HeadingWithIcon>
      </div>
      <div className="pt-10 md:pt-16 lg:pt-20">
        <div className="relative mx-auto flex items-center justify-center lg:max-w-5xl">
          <Carousel
            opts={{ loop: true }}
            plugins={[AutoScroll({ playOnInit: true })]}
          >
            <CarouselContent className="ml-0">
              {badges.map((badge) => (
                <CarouselItem
                  key={badge.id}
                  className="flex basis-1/3 justify-center pl-0 sm:basis-1/4 md:basis-1/5 lg:basis-1/6"
                >
                  <div className="mx-10 flex shrink-0 items-center justify-center">
                    <div className="group relative">
                      <CldLogoImage
                        src={badge.image}
                        alt={badge.description}
                        className={badge.className}
                        width={96}
                        height={96}
                      />
                      {/* Tooltip on hover */}
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full transform opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <div className="whitespace-nowrap rounded-lg bg-black px-3 py-2 text-sm text-white shadow-lg">
                          <div className="font-semibold">{badge.title}</div>
                          <div className="text-xs text-gray-300">
                            {badge.platform}
                          </div>
                          <div className="text-xs text-gray-400">
                            {badge.issueDate}
                          </div>
                        </div>
                        <div className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-black"></div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="absolute inset-y-0 left-0 w-12 bg-linear-to-r from-background to-transparent"></div>
          <div className="absolute inset-y-0 right-0 w-12 bg-linear-to-l from-background to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export { Badges };
