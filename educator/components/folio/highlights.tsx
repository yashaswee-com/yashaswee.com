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
import { HIGHLIGHTS } from "@/data/highlights";
import { SITE } from "@/data/constants";
import { CldImageWrapper } from "@/components/ui/cld-image";
import { getPublicItems } from "@/lib/filtering";

import { AvatarGroup, AvatarGroupTooltip } from "../ui/shadcn-io/avatar-group";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { HeadingWithIcon } from "../ui/heading";

interface HighlightsProps {
  title?: string;
  description?: string;
}

const Highlights = ({
  title = "Highlights",
  description = "Discover the latest achievements and notable contributions.",
}: HighlightsProps) => {
  // Filter highlights using the three-level filtering system
  const filteredHighlights = getPublicItems(HIGHLIGHTS);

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

  // Don't render if no highlights
  if (!filteredHighlights || filteredHighlights.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container">
        <div className="mb-8 flex items-end justify-between md:mb-14 lg:mb-16">
          <div className="flex flex-col gap-4">
            <HeadingWithIcon
              icon={SITE.section.highlights.icon}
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
              className={`h-3 w-3 rounded-full transition-colors p-1 ${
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
