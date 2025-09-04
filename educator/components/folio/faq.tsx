import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SITE } from "@/data/constants";
import { FAQS, FaqItem } from "@/data/faq";
import { formatText } from "@/lib/utils";
import { config } from "@/lib/config";

import { TextAnimate } from "../magicui/text-animate";
interface FaqProps {
  heading?: string;
  description?: string;
  items?: FaqItem[];
}

const Faq = ({
  heading = SITE.section.faq.title,
  description = SITE.section.faq.description,
  items = FAQS,
}: FaqProps) => {
  // Don't render if no FAQ items
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container space-y-16">
        <div className="mx-auto flex max-w-3xl flex-col text-left md:text-center">
          <h2 className="mb-3 text-3xl font-semibold md:mb-4 lg:mb-6 lg:text-4xl">
            <TextAnimate animation="blurInUp" by="character" once>
              {heading}
            </TextAnimate>
          </h2>
          <p className="text-muted-foreground lg:text-lg">{description}</p>
        </div>
        <Accordion
          type="single"
          collapsible
          className="mx-auto w-full lg:max-w-3xl"
        >
          {items.map((item) => (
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
