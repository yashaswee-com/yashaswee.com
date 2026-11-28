"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import type { GalleryItem } from "@/types";
import { CldImageWrapper } from "@/components/ui/cld-image";
import { formatText } from "@/lib/utils";
import { config } from "@/lib/config";
import { SITE } from "@/features/constants";
import { HeadingWithIcon } from "@/components/ui/heading";
import HeroVideoDialog from "@/components/magicui/hero-video-dialog";
import { ContentState } from "@/components/ui/content-state";
import { resolveCollectionData } from "@/lib/state/resolve-data-state";
import { useLocale } from "@/components/providers/locale-provider";
import { DataState } from "@/lib/enums";

import { useGalleryQuery } from "../hooks/use-gallery-query";
import { GALLERY_ITEMS } from "../data/gallery";

export interface GalleryProps {
  heading?: string;
  demoUrl?: string;
  items?: GalleryItem[];
}

const Gallery = ({
  heading,
  demoUrl = "/gallery", // or use a config value
  items: propItems,
}: GalleryProps) => {
  const { content } = useLocale();
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  // Use TanStack Query to fetch gallery items
  // React Query is the single source of truth for gallery data
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
    refetch,
  } = useGalleryQuery({
    public: true,
    featured: true,
    enabled: !propItems, // Only fetch if items not provided as props
  });

  const { items, state: dataState } = resolveCollectionData({
    provided: propItems,
    queryData,
    fallback: GALLERY_ITEMS,
    isLoading: queryLoading,
    error: queryError,
  });

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log("[OK] Gallery items loaded from Supabase:", queryData.length);
    }
    if (queryError) {
      console.error(
        "[ERROR] Error loading gallery items from database:",
        queryError
      );
    }
  }, [queryData, queryError]);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
    };
    updateSelection();
    carouselApi.on("select", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);

  if (dataState !== DataState.Available && dataState !== DataState.Stale) {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={dataState}
            section="gallery"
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
      <div className="container">
        <div className="mb-8 flex flex-col justify-between md:mb-14 md:flex-row md:items-end lg:mb-16">
          <div>
            <HeadingWithIcon
              icon={SITE.section.gallery.icon}
              className="mb-3 text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6"
            >
              {heading ?? content.sections.gallery.title}
            </HeadingWithIcon>
            <p className="mb-4 text-muted-foreground italic">
              {content.sections.gallery.description}
            </p>
            <a
              href={demoUrl}
              className="group flex items-center gap-1 text-sm font-medium md:text-base lg:text-lg"
            >
              View all
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="mt-8 flex shrink-0 items-center justify-start gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                carouselApi?.scrollPrev();
              }}
              disabled={!canScrollPrev}
              className="disabled:pointer-events-auto"
              aria-label="Previous gallery item"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                carouselApi?.scrollNext();
              }}
              disabled={!canScrollNext}
              className="disabled:pointer-events-auto"
              aria-label="Next gallery item"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>
      <div className="w-full max-w-full">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
          className="relative w-full max-w-full md:left-[-1rem]"
        >
          <CarouselContent className="hide-scrollbar w-full max-w-full md:-mr-4 md:ml-8 2xl:ml-[max(8rem,calc(50vw-700px+1rem))] 2xl:mr-[max(0rem,calc(50vw-700px-1rem))] pl-16">
            {items.map((item) => (
              <CarouselItem key={item.id} className="ml-8 md:max-w-[452px]">
                <a
                  href={item.href}
                  className="group flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-3/2 flex overflow-clip rounded-xl">
                      <div className="flex-1">
                        <div className="relative h-full w-full origin-bottom transition duration-300 group-hover:scale-105">
                          {item.type === "video" &&
                          item.thumbnailUrl &&
                          item.assetUrl ? (
                            <HeroVideoDialog
                              videoSrc={item.assetUrl}
                              thumbnailSrc={item.thumbnailUrl}
                              thumbnailAlt={item.title}
                              animationStyle="from-center"
                              fullScreen={true}
                              closeButtonPosition="outside"
                              className="h-full w-full"
                            />
                          ) : (
                            <CldImageWrapper
                              src={
                                item.thumbnailUrl ||
                                item.image ||
                                "https://placehold.co/452x301"
                              }
                              alt={item.title}
                              className="h-full w-full object-cover object-top"
                              width={452}
                              height={301}
                              preset="medium"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mb-2 line-clamp-3 break-words pt-4 text-lg font-medium md:mb-3 md:pt-4 md:text-xl lg:pt-4 lg:text-2xl">
                    {formatText(item.title, config.textLengths.medium)}
                  </div>
                  <div className="text-muted-foreground mb-8 line-clamp-2 text-sm md:mb-12 md:text-base lg:mb-9">
                    {formatText(
                      item.description || "",
                      config.textLengths.cardDescription
                    )}
                  </div>
                  <div className="flex items-center text-sm">
                    View details about {item.title}{" "}
                    <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                  </div>
                </a>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export { Gallery };
