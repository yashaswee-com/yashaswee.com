"use client";

import { useState } from "react";

import { useConstantsQuery, SITE as FALLBACK_SITE } from "@/features/constants";
import { useLocale } from "@/components/providers/locale-provider";
import { calendar } from "@/lib/config";
import { config } from "@/lib/config";

import { HeadingWithIcon } from "../ui/heading";
import { LoadingSkeleton } from "../ui/loading";
interface ContactProps {
  title?: string;
  description?: string;
}

const Contact = (props: ContactProps) => {
  const { content } = useLocale();
  const [calendarLoading, setCalendarLoading] = useState(true);
  // Fetch constants from database
  const { data: constantsData } = useConstantsQuery();
  const siteConfig = constantsData?.siteConfig ?? null;

  const title =
    props.title ??
    content.contact.title ??
    siteConfig?.section?.contact?.title ??
    FALLBACK_SITE.section.contact.title;

  const description =
    props.description ??
    content.contact.description ??
    siteConfig?.section?.contact?.description ??
    FALLBACK_SITE.section.contact.description;

  const icon =
    siteConfig?.section?.contact?.icon || FALLBACK_SITE.section.contact.icon;
  const bookingUrl = `${calendar.bookingUrl}${
    calendar.bookingUrl.includes("?") ? "&" : "?"
  }embed=true`;

  return (
    <section className="py-8">
      <div className="container">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 lg:flex-row lg:gap-20">
          <div className="mx-auto flex max-w-sm flex-col justify-between gap-10">
            <div className="text-center lg:text-left">
              <HeadingWithIcon
                icon={icon}
                className="mb-2 text-5xl font-semibold lg:mb-1 lg:text-6xl"
              >
                {title}
              </HeadingWithIcon>
              <p className="text-muted-foreground italic">{description}</p>
            </div>
          </div>
          <div className="mx-auto max-w-xl rounded-lg border bg-muted/30 p-8 text-center lg:text-left">
            <p className="text-lg font-semibold">
              Open to software engineering roles and technical collaborations.
            </p>
            <p className="mt-3 text-muted-foreground">
              Email{" "}
              <a
                href={`mailto:${config.brand.email}`}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                {config.brand.email}
              </a>{" "}
              or book a conversation below.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-5xl">
          <h2 className="mb-6 text-center text-3xl font-semibold">
            Book a conversation
          </h2>
          <div className="relative min-h-[720px] overflow-hidden rounded-lg border bg-background">
            {calendarLoading && (
              <div
                className="absolute inset-0 z-10"
                role="status"
                aria-label="Loading booking calendar"
              >
                <LoadingSkeleton className="h-full w-full rounded-none" />
              </div>
            )}
            <iframe
              src={bookingUrl}
              title="Book a meeting with Yashaswee Kesharwani"
              className={`cal-booking-frame h-[720px] w-full border-0 bg-background transition-opacity duration-300 ${
                calendarLoading ? "opacity-0" : "opacity-100"
              }`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="camera; microphone; fullscreen; payment"
              data-lenis-prevent
              onLoad={() => setCalendarLoading(false)}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export { Contact };
