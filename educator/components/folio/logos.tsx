"use client";

import AutoScroll from "embla-carousel-auto-scroll";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { SITE } from "@/data/constants";
import { LOGOS } from "@/data/logos";
import { CldLogoImage } from "@/components/ui/cld-image";

import { TextAnimate } from "../magicui/text-animate";

interface Logo {
  id: string;
  description: string;
  image: string; // Now contains Cloudinary public ID instead of full URL
  className?: string;
}

interface LogosProps {
  heading?: string;
  logos?: Logo[];
  className?: string;
}

const Logos = ({
  heading = SITE.section.logos.heading,
  logos = LOGOS,
}: LogosProps) => {
  // Don't render if no logos
  if (!logos || logos.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container flex flex-col items-center text-center">
        <h1 className="text-2xl font-bold italic text-pretty lg:text-4xl">
          <TextAnimate animation="blurInUp" by="character" once>
            {heading}
          </TextAnimate>
        </h1>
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
