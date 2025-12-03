"use client";

import { useEffect } from "react";
import { getCldImageUrl } from "next-cloudinary";

import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { SITE } from "@/features/constants";
import { CldImageWrapper } from "@/components/ui/cld-image";
import { formatText } from "@/lib/utils";
import { config } from "@/lib/config";
import { RatingBar } from "@/components/ui/rating-bar";
import { TestimonialItem } from "@/types";
import { HeadingWithIcon } from "@/components/ui/heading";

import { TESTIMONIALS } from "../data/testimonial";
import { useTestimonialQuery } from "../hooks/use-testimonial-query";
import { useTestimonialStore } from "../store/testimonial-store";

export interface TestimonialProps {
  heading?: string;
  description?: string;
  testimonials?: TestimonialItem[];
}

const Testimonial = ({
  heading = SITE.section.testimonial.title,
  description = SITE.section.testimonial.description,
  testimonials: propTestimonials,
}: TestimonialProps) => {
  // Use TanStack Query to fetch testimonials
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
  } = useTestimonialQuery({
    public: true,
    enabled: !propTestimonials, // Only fetch if testimonials not provided as props
  });

  // Get items from Zustand store or use props/fallback
  const storeItems = useTestimonialStore((state) => state.items);
  const testimonials =
    propTestimonials ||
    queryData ||
    (storeItems.length > 0 ? storeItems : TESTIMONIALS);
  const isLoading = queryLoading && !propTestimonials;

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log("[OK] Testimonials loaded from Supabase:", queryData.length);
    }
    if (queryError) {
      console.error(
        "[ERROR] Error loading testimonials from database:",
        queryError
      );
    }
  }, [queryData, queryError]);

  // Show loading state
  if (isLoading) {
    return (
      <section className="py-8">
        <div className="container">
          <p className="text-muted-foreground">Loading testimonials...</p>
        </div>
      </section>
    );
  }

  // Don't render if no testimonials
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container">
        <div className="flex flex-col gap-6">
          <HeadingWithIcon
            icon={SITE.section.testimonial.icon}
            className="text-3xl font-medium lg:text-4xl"
          >
            {heading}
          </HeadingWithIcon>
          <p className="max-w-lg text-muted-foreground">{description}</p>
          <div className="grid grid-cols-1 items-stretch gap-x-0 gap-y-4 lg:grid-cols-3 lg:gap-4">
            <CldImageWrapper
              src={testimonials[0].image}
              alt={testimonials[0].name}
              className="h-72 w-full rounded-md object-cover lg:h-auto"
              preset="medium"
              width={400}
              height={288}
            />
            <Card className="col-span-2 flex items-center justify-center p-6">
              <div className="flex flex-col gap-4">
                <RatingBar
                  rating={testimonials[0].rating}
                  size="lg"
                  className="mb-2"
                />
                <q className="text-xl font-medium lg:text-3xl italic">
                  {formatText(
                    testimonials[0].content,
                    config.textLengths.testimonial
                  )}
                </q>
                <div className="flex flex-col items-start">
                  <p className="font-medium">
                    <span className="text-primary font-bold">
                      {testimonials[0].name}
                    </span>
                  </p>
                  <p className="text-muted-foreground">
                    {testimonials[0].role}
                  </p>
                </div>
              </div>
            </Card>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {testimonials.slice(1).map((testimonial) => (
              <Card key={testimonial.id}>
                <CardContent className="px-6 pt-6 leading-7 text-foreground/70 italic">
                  <div className="flex flex-col gap-3">
                    <RatingBar
                      rating={testimonial.rating}
                      size="md"
                      className="mb-1"
                    />
                    <q>
                      {formatText(
                        testimonial.content,
                        config.textLengths.testimonial
                      )}
                    </q>
                  </div>
                </CardContent>
                <CardFooter>
                  <div className="flex gap-4 leading-5">
                    <Avatar className="size-9 rounded-full ring-1 ring-input">
                      <AvatarImage
                        src={getCldImageUrl({
                          src: testimonial.image,
                          width: 36,
                          height: 36,
                          crop: "fill",
                          gravity: "face",
                        })}
                        alt={testimonial.name}
                      />
                    </Avatar>
                    <div className="text-sm">
                      <p className="font-medium">
                        <span className="text-primary font-bold">
                          {testimonial.name}
                        </span>
                      </p>
                      <p className="text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { Testimonial };
