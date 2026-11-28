"use client";

import { useEffect } from "react";
import AutoScroll from "embla-carousel-auto-scroll";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { HeadingWithIcon } from "@/components/ui/heading";
import { SITE } from "@/features/constants";
import { CldLogoImage } from "@/components/ui/cld-image";
import { Logo } from "@/types";
import { ContentState } from "@/components/ui/content-state";
import { resolveCollectionData } from "@/lib/state/resolve-data-state";
import { DataState } from "@/lib/enums";

import { LOGOS } from "../data/logos";
import { useLogosQuery } from "../hooks/use-logos-query";

export interface LogosProps {
  heading?: string;
  logos?: Logo[];
  className?: string;
}

const Logos = ({
  heading = SITE.section.logos.title,
  logos: propLogos,
}: LogosProps) => {
  // Use TanStack Query to fetch logos
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
    refetch,
  } = useLogosQuery({
    enabled: !propLogos, // Only fetch if logos not provided as props
  });

  const { items: logos, state: dataState } = resolveCollectionData({
    provided: propLogos,
    queryData,
    fallback: LOGOS,
    isLoading: queryLoading,
    error: queryError,
  });

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log("[OK] Logos loaded from Supabase:", queryData.length);
    }
    if (queryError) {
      console.error("[ERROR] Error loading logos from database:", queryError);
    }
  }, [queryData, queryError]);

  if (dataState !== DataState.Available && dataState !== DataState.Stale) {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={dataState}
            section="institutions"
            onRetry={
              dataState === DataState.Error ? () => void refetch() : undefined
            }
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="container flex flex-col items-center text-center">
        <HeadingWithIcon
          icon={SITE.section.logos.icon}
          className="text-2xl font-bold italic text-pretty lg:text-4xl"
        >
          {heading}
        </HeadingWithIcon>
      </div>
      <div className="pt-10 md:pt-16 lg:pt-20">
        <div className="relative mx-auto flex items-center justify-center lg:max-w-5xl">
          <Carousel
            opts={{ loop: true }}
            plugins={[AutoScroll({ playOnInit: true })]}
          >
            <CarouselContent className="ml-0">
              {logos.map((logo) => (
                <CarouselItem
                  key={logo.id}
                  className="flex basis-1/3 justify-center pl-0 sm:basis-1/4 md:basis-1/5 lg:basis-1/6"
                >
                  <div className="mx-10 flex shrink-0 items-center justify-center">
                    <div>
                      <CldLogoImage
                        src={logo.image}
                        alt={logo.description}
                        className={logo.className}
                        width={96}
                        height={96}
                      />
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

export { Logos };
