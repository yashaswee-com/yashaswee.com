"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import { BlurFade } from "../magicui/blur-fade";
import { Lens } from "../magicui/lens";
import { AuroraText } from "../magicui/aurora-text";

import { CldImageWrapper } from "@/components/ui/cld-image";
import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { GALLERY_ITEMS } from "@/data/gallery";
import { cn } from "@/lib/utils";
import { EDUCATOR } from "@/data/constants";

export interface GalleryProps {
  tagline?: string;
  demoUrl?: string;
  items?: typeof GALLERY_ITEMS;
}

const CarouselHero = ({
  tagline = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has",
  items = GALLERY_ITEMS,
}: GalleryProps) => {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [current, setCurrent] = useState(0);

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

  // Auto-scroll every 4 seconds
  useEffect(() => {
    if (!carouselApi) return;

    const interval = setInterval(() => {
      carouselApi.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [carouselApi]);

  return (
    <section className="py-8">
      <div className="container">
        <div className="mb-8 flex flex-col justify-between md:mb-14 md:flex-row md:items-end lg:mb-16">
          <div>
            <h2 className="text-4xl italic font-semibold md:mb-4 md:text-4xl lg:mb-6">
              <AuroraText>{EDUCATOR.firstName} ‎</AuroraText>{" "}
              {EDUCATOR.lastName}
              <span className="wave font-normal">👋</span>
            </h2>
            <a className="group flex items-center gap-1 text-sm font-medium md:text-base lg:text-lg italic">
              {tagline}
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
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => carouselApi?.scrollNext()}
              disabled={!canScrollNext}
              className="disabled:pointer-events-auto"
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
          <CarouselContent className="hide-scrollbar w-full max-w-full md:-mr-4 md:ml-8 2xl:ml-[max(8rem,calc(50vw-700px+1rem))] 2xl:mr-[max(0rem,calc(50vw-700px-1rem))]">
            {items.map((item, index) => (
              <CarouselItem
                key={item.id}
                className="ml-8 md:max-w-[452px] transition-all duration-500"
              >
                <a
                  href={item.href}
                  className={cn(
                    "group flex flex-col justify-between rounded-xl transition-all duration-500",
                    index === current ? "opacity-100" : "scale-60 opacity-80"
                  )}
                >
                  <div>
                    <div className="aspect-3/2 flex overflow-clip rounded-xl">
                      <div className="flex-1">
                        <div className="relative h-full w-full origin-bottom transition duration-300 group-hover:scale-105">
                          <BlurFade
                            duration={2}
                            key={item.image}
                            delay={0.25 + index * 0.05}
                            inView
                          >
                            <Lens
                              zoomFactor={2}
                              lensSize={150}
                              isStatic={false}
                              ariaLabel="Zoom Area"
                            >
                              <CldImageWrapper
                                src={item.image}
                                alt={item.title}
                                className="h-full w-full object-cover object-center"
                                preset="medium"
                                width={452}
                                height={301}
                              />
                            </Lens>
                          </BlurFade>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mb-2 line-clamp-3 break-words pt-4 text-lg font-semibold md:mb-3 md:pt-4 md:text-xl lg:pt-4 lg:text-2xl text-primary">
                    <AuroraText>{item.title}</AuroraText>
                  </div>
                  <div className="text-muted-foreground mb-8 line-clamp-2 text-sm md:mb-12 md:text-base lg:mb-9 italic">
                    {item.description}
                  </div>
                  <div className="flex items-center text-sm">
                    Read more{" "}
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

export { CarouselHero };
