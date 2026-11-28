"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useConstantsQuery, SITE as FALLBACK_SITE } from "@/features/constants";
import { useConstantsStore as useConstantsStoreForSite } from "@/features/constants/store/constants-store";
import { CldImageWrapper } from "@/components/ui/cld-image";
import {
  AvatarGroup,
  AvatarGroupTooltip,
} from "@/components/ui/shadcn-io/avatar-group";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { HeadingWithIcon } from "@/components/ui/heading";
import { getPublicItems } from "@/lib/filtering";
import { Highlight } from "@/types";
import { ContentState } from "@/components/ui/content-state";
import { resolveDataState } from "@/lib/state/resolve-data-state";
import { useLocale } from "@/components/providers/locale-provider";

import { HIGHLIGHTS } from "../data/highlights";
import { useHighlightsQuery } from "../hooks/use-highlights-query";
import { useHighlightsStore } from "../store/highlights-store";

export interface HighlightsProps {
  title?: string;
  description?: string;
  highlights?: Highlight[];
}

const Highlights = (props: HighlightsProps) => {
  const { content } = useLocale();
  // Fetch constants from database for section config
  const { data: constantsData } = useConstantsQuery();
  const storeSiteConfig = useConstantsStoreForSite((state) => state.siteConfig);

  // Use query data, store data, or fallback
  const siteConfig = constantsData?.siteConfig || storeSiteConfig;
  const highlightsSection =
    siteConfig?.section?.highlights || FALLBACK_SITE.section.highlights;

  const title =
    props.title ||
    content.sections.highlights.title ||
    highlightsSection?.title ||
    "Highlights";
  const description =
    props.description ||
    content.sections.highlights.description ||
    highlightsSection?.description ||
    "Discover the latest achievements and notable contributions.";

  // Use TanStack Query to fetch highlights
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
    refetch,
  } = useHighlightsQuery({
    public: true,
    enabled: !props.highlights, // Only fetch if highlights not provided as props
  });

  // Get items from Zustand store or use props/fallback
  const storeItems = useHighlightsStore((state) => state.items);
  const highlights =
    props.highlights ??
    (queryData?.length
      ? queryData
      : storeItems.length > 0
        ? storeItems
        : HIGHLIGHTS);
  const isLoading = queryLoading && !props.highlights;

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log("[OK] Highlights loaded from Supabase:", queryData.length);
    }
    if (queryError) {
      console.error(
        "[ERROR] Error loading highlights from database:",
        queryError
      );
    }
  }, [queryData, queryError]);

  // Filter highlights using the three-level filtering system
  const filteredHighlights = getPublicItems(highlights);

  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
      setCurrentSlide(carouselApi.selectedScrollSnap());
    };
    updateSelection();
    carouselApi.on("select", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);

  const dataState = resolveDataState({
    itemCount: filteredHighlights.length,
    isLoading,
    error: queryError,
  });
  if (dataState !== "available") {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={dataState}
            section={content.sections.highlights.title}
            onRetry={dataState === "error" ? () => void refetch() : undefined}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="container">
        <div className="mb-8 flex items-end justify-between md:mb-14 lg:mb-16">
          <div className="flex flex-col gap-4">
            <HeadingWithIcon
              icon={
                highlightsSection?.icon || FALLBACK_SITE.section.highlights.icon
              }
              className="text-3xl font-medium md:text-4xl lg:text-5xl"
            >
              {title}
            </HeadingWithIcon>
            <p className="max-w-lg text-muted-foreground">{description}</p>
          </div>
          <div className="hidden shrink-0 gap-2 md:flex">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => {
                carouselApi?.scrollPrev();
              }}
              disabled={!canScrollPrev}
              className="disabled:pointer-events-auto"
              aria-label="Previous highlight"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => {
                carouselApi?.scrollNext();
              }}
              disabled={!canScrollNext}
              className="disabled:pointer-events-auto"
              aria-label="Next highlight"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>
      <div className="w-full">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
        >
          <CarouselContent className="ml-0 2xl:mr-[max(0rem,calc(50vw-700px))] 2xl:ml-[max(8rem,calc(50vw-700px))]">
            {filteredHighlights.map((highlight) => (
              <CarouselItem
                key={highlight.id}
                className="max-w-[320px] pl-[20px] lg:max-w-[360px]"
              >
                <a href={highlight.url} className="group rounded-xl">
                  <div className="group relative h-full min-h-[27rem] max-w-full overflow-hidden rounded-xl md:aspect-5/4 lg:aspect-16/9">
                    <CldImageWrapper
                      src={highlight.image}
                      alt={highlight.title}
                      className="absolute h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      preset="medium"
                      width={360}
                      height={270}
                    />
                    <div className="absolute inset-0 h-full bg-[linear-gradient(transparent_20%,var(--primary)_100%)] mix-blend-multiply" />
                    <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-4 py-2 text-white md:p- md:py-2">
                      {highlight.related.length > 0 && (
                        <AvatarGroup variant="motion" className="h-12 mb-4">
                          {highlight.related.map((related, index) => (
                            <Avatar
                              key={index}
                              className="size-12 border-3 border-background"
                            >
                              <AvatarImage src={related.avatar} alt="" />
                              <AvatarFallback>
                                {related.name.charAt(0)}
                              </AvatarFallback>
                              <AvatarGroupTooltip className="text-white italic">
                                <p>{related.name}</p>
                                <p className="text-xs opacity-80">
                                  {related.affiliation}
                                </p>
                              </AvatarGroupTooltip>
                            </Avatar>
                          ))}
                        </AvatarGroup>
                      )}

                      <div className="flex items-center text-sm font-semibold">
                        Learn more about {highlight.title}{" "}
                        <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                      </div>
                      <div className="mb-2 pt-4 text-xl md:mb-3 md:pt-4 lg:pt-4 italic">
                        {highlight.title}
                      </div>
                      <div className="mb-8 line-clamp-2 md:mb-12 lg:mb-9 text-sm opacity-90">
                        {highlight.description}
                      </div>
                    </div>
                  </div>
                </a>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className="mt-8 flex justify-center gap-2">
          {filteredHighlights.map((_, index) => (
            <button
              key={index}
              className={`h-8 w-8 rounded-full transition-colors p-2 ${
                currentSlide === index ? "bg-primary" : "bg-primary/20"
              }`}
              onClick={() => carouselApi?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { Highlights };
