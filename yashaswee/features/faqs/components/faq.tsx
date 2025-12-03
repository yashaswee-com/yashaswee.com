"use client";

import { useEffect } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HeadingWithIcon } from "@/components/ui/heading";
import { SITE } from "@/features/constants";
import { FaqItem } from "@/types";
import { formatText } from "@/lib/utils";
import { config } from "@/lib/config";

import { FAQS } from "../data/faq";
import { useFaqsQuery } from "../hooks/use-faqs-query";
import { useFaqsStore } from "../store/faqs-store";

export interface FaqProps {
  heading?: string;
  description?: string;
  items?: FaqItem[];
}

const Faq = ({
  heading = SITE.section.faq.title,
  description = SITE.section.faq.description,
  items: propItems,
}: FaqProps) => {
  // Use TanStack Query to fetch FAQs
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
  } = useFaqsQuery({
    enabled: !propItems, // Only fetch if items not provided as props
  });

  // Get items from Zustand store or use props/fallback
  const storeItems = useFaqsStore((state) => state.items);
  const items =
    propItems || queryData || (storeItems.length > 0 ? storeItems : FAQS);
  const isLoading = queryLoading && !propItems;

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log("[OK] FAQs loaded from Supabase:", queryData.length);
    }
    if (queryError) {
      console.error("[ERROR] Error loading FAQs from database:", queryError);
    }
  }, [queryData, queryError]);

  // Show loading state
  if (isLoading) {
    return (
      <section className="py-8">
        <div className="container">
          <p className="text-muted-foreground">Loading FAQs...</p>
        </div>
      </section>
    );
  }

  // Don't render if no FAQ items
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container space-y-16">
        <div className="mx-auto flex max-w-3xl flex-col text-left md:text-center">
          <HeadingWithIcon
            icon={SITE.section.faq.icon}
            className="mb-3 text-3xl font-semibold md:mb-4 lg:mb-6 lg:text-4xl"
          >
            {heading}
          </HeadingWithIcon>
          <p className="text-muted-foreground lg:text-lg">{description}</p>
        </div>
        <Accordion
          type="single"
          collapsible
          className="mx-auto w-full lg:max-w-3xl"
        >
          {items.map((item: FaqItem) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="transition-opacity duration-200 hover:no-underline hover:opacity-60">
                <div className="font-medium sm:py-1 lg:py-2 lg:text-lg">
                  {formatText(item.question, config.textLengths.medium)}
                </div>
              </AccordionTrigger>
              <AccordionContent className="sm:mb-1 lg:mb-2">
                <div className="text-muted-foreground lg:text-lg italic">
                  {formatText(item.answer, config.textLengths.faqAnswer)}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export { Faq };
