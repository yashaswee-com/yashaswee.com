"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";

import { CldImageWrapper } from "@/components/ui/cld-image";
import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { cn, formatText } from "@/lib/utils";
import { EDUCATOR } from "@/features/constants";
import { config } from "@/lib/config";
import { getAudioManager } from "@/lib/audio-manager";
import { AuroraText } from "@/components/magicui/aurora-text";
import { Lens } from "@/components/magicui/lens";
import { BlurFade } from "@/components/magicui/blur-fade";
import HeroVideoDialog from "@/components/magicui/hero-video-dialog";
import { useLocale } from "@/components/providers/locale-provider";
import { ContentState } from "@/components/ui/content-state";
import { DataState } from "@/lib/enums";
import { resolveCollectionData } from "@/lib/state/resolve-data-state";
import { createLogger } from "@/lib/logger";

import { useHeroQuery } from "../hooks/use-hero-query";
import { HERO_ITEMS } from "../data/hero";

const logger = createLogger({
  module: "features/hero/components/carousel-hero",
});

export interface GalleryProps {
  tagline?: string;
  demoUrl?: string;
  items?: typeof HERO_ITEMS;
}

const CarouselHero = ({ tagline, items: itemsProp }: GalleryProps) => {
  const { content } = useLocale();
  // Fetch from database
  const {
    data: dbItems,
    isLoading,
    error,
    refetch,
  } = useHeroQuery({
    public: true,
    enabled: !itemsProp,
  });
  const { items, state: dataState } = resolveCollectionData({
    provided: itemsProp,
    queryData: dbItems,
    fallback: HERO_ITEMS,
    isLoading,
    error,
  });
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [current, setCurrent] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const displayTagline = tagline ?? content.hero.tagline;

  // Audio functionality
  const handlePlayHeroVoice = async () => {
    try {
      const audioManager = getAudioManager();
      await audioManager.play("HERO_VOICE", {
        volume: 0.8,
        onStart: () => {
          logger.info("Playing hero voice introduction");
        },
        onEnd: () => {
          logger.info("Hero voice introduction completed");
        },
        onError: (error) => {
          logger.error({ err: error }, "Error playing hero voice:");
        },
      });
    } catch (error) {
      logger.error({ err: error }, "Failed to play hero voice:");
    }
  };

  // Handle video state changes
  const handleVideoStateChange = (playing: boolean) => {
    setIsVideoPlaying(playing);
  };

  // Update prev/next button state & current index
  useEffect(() => {
    if (!carouselApi) return;

    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
      setCurrent(carouselApi.selectedScrollSnap()); // active index
    };

    updateSelection();
    carouselApi.on("select", updateSelection);

    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);

  // Auto-scroll every 4 seconds (paused when video is playing)
  useEffect(() => {
    if (!carouselApi || isVideoPlaying) return;

    const interval = setInterval(() => {
      carouselApi.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [carouselApi, isVideoPlaying]);

  if (dataState !== DataState.Available && dataState !== DataState.Stale) {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={dataState}
            section={content.sections.highlights.title}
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
            <h2 className="text-4xl italic font-semibold md:mb-4 md:text-4xl lg:mb-6">
              {content.hero.greeting} ‎
              <AuroraText>{EDUCATOR.fullName}</AuroraText>{" "}
              <span className="wave font-normal">👋</span>‎ ‎{content.hero.from}{" "}
              {EDUCATOR.country}
              <Button
                size="icon"
                variant="ghost"
                onClick={handlePlayHeroVoice}
                className="ml-3 h-8 w-8 rounded-full hover:bg-primary/10 transition-colors"
                title={content.hero.intro}
              >
                <Volume2 className="h-4 w-4" />
              </Button>
            </h2>
            <a className="group flex items-center gap-1 text-sm font-medium md:text-base lg:text-lg italic mt-2">
              {displayTagline}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="mt-8 flex shrink-0 items-center justify-start gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => carouselApi?.scrollPrev()}
              disabled={!canScrollPrev}
              className="disabled:pointer-events-auto"
              aria-label={content.hero.previous}
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => carouselApi?.scrollNext()}
              disabled={!canScrollNext}
              className="disabled:pointer-events-auto"
              aria-label={content.hero.next}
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
            loop: true,
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
          className="relative w-full max-w-full md:left-[-1rem]"
        >
          <CarouselContent className="hide-scrollbar w-full max-w-full md:-mr-4 md:ml-8 2xl:ml-[max(8rem,calc(50vw-700px+1rem))] 2xl:mr-[max(0rem,calc(50vw-700px-1rem))] pl-6">
            {items.map((item, index) => (
              <CarouselItem
                key={item.id}
                className="ml-8 md:max-w-[452px] transition-all duration-500"
              >
                <div
                  className={cn(
                    "group flex flex-col justify-between rounded-xl transition-all duration-500",
                    index === current ? "opacity-100" : "scale-50 opacity-20"
                  )}
                >
                  <div>
                    <div className="aspect-3/2 flex overflow-clip rounded-xl">
                      <div className="flex-1">
                        <div className="relative h-full w-full origin-bottom transition duration-300 group-hover:scale-105">
                          <BlurFade
                            duration={2}
                            key={item.thumbnailUrl}
                            delay={0.25 + index * 0.05}
                            inView
                          >
                            {item.type === "video" ? (
                              <HeroVideoDialog
                                videoSrc={item.assetUrl}
                                thumbnailSrc={item.thumbnailUrl}
                                thumbnailAlt={item.title}
                                animationStyle="from-center"
                                fullScreen={true}
                                closeButtonPosition="outside"
                                onVideoStateChange={handleVideoStateChange}
                                className="h-full w-full"
                              />
                            ) : (
                              <Lens
                                zoomFactor={2}
                                lensSize={150}
                                isStatic={false}
                                ariaLabel="Zoom Area"
                              >
                                <CldImageWrapper
                                  src={item.thumbnailUrl}
                                  alt={item.title}
                                  className="h-full w-full object-cover object-center"
                                  preset="medium"
                                  width={452}
                                  height={301}
                                  sizes="(min-width: 768px) 452px, calc(100vw - 64px)"
                                  priority={index === 0}
                                  loading={index === 0 ? "eager" : "lazy"}
                                />
                              </Lens>
                            )}
                          </BlurFade>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mb-2 line-clamp-3 break-words pt-4 text-lg font-semibold md:mb-3 md:pt-4 md:text-xl lg:pt-4 lg:text-2xl text-primary">
                    <AuroraText>
                      {formatText(item.title, config.textLengths.medium)}
                    </AuroraText>
                  </div>
                  <div className="text-muted-foreground mb-8 line-clamp-2 text-sm md:mb-12 md:text-base lg:mb-9 italic">
                    {formatText(
                      item.description || "",
                      config.textLengths.cardDescription
                    )}
                  </div>
                  <div className="flex items-center text-sm">
                    {item.type === "video"
                      ? `${content.hero.video} ${item.title}`
                      : `${content.hero.read} ${item.title}`}{" "}
                    <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export { CarouselHero };
