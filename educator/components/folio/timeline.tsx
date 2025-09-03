import { ArrowUpRight } from "lucide-react";

import { TextAnimate } from "../magicui/text-animate";
import { BlurFade } from "../magicui/blur-fade";
import { LinkPreview } from "../aceternity/link-preview";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SITE } from "@/data/constants";
import { TIMELINE_ITEMS, TimelineEntry } from "@/data/timeline";
import { CldImageWrapper } from "@/components/ui/cld-image";

export interface TimelineProps {
  title?: string;
  description?: string;
  entries?: TimelineEntry[];
  className?: string;
}

const Timeline = ({
  title = SITE.section.timeline.title,
  description = SITE.section.timeline.description,
  entries = TIMELINE_ITEMS,
}: TimelineProps) => {
  return (
    <section className="py-8">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-4 text-3xl font-bold tracking-tight md:text-5xl">
            <TextAnimate animation="blurInUp" by="character" once>
              {title}
            </TextAnimate>
          </h1>
          <p className="mb-6 text-base text-muted-foreground md:text-lg">
            {description}
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-3xl space-y-16 md:mt-24 md:space-y-24">
          {entries.map((entry, index) => (
            <div
              key={index}
              className="relative flex flex-col gap-4 md:flex-row md:gap-16"
            >
              <div className="top-8 flex h-min w-64 shrink-0 items-center gap-4 md:sticky">
                <Badge variant="secondary" className="text-xs">
                  {entry.version}
                </Badge>
                <span className="text-xs font-medium text-muted-foreground">
                  {entry.date}
                </span>
              </div>
              <div className="flex flex-col">
                <h2 className="mb-3 text-lg leading-tight font-bold text-foreground/90 md:text-2xl">
                  {entry.title}
                </h2>
                <p className="text-sm text-muted-foreground md:text-base italic">
                  {entry.description}
                </p>
                {entry.items && entry.items.length > 0 && (
                  <ul className="mt-4 ml-4 space-y-1.5 text-sm text-muted-foreground md:text-base">
                    {entry.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="list-disc">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {entry.image && (
                  <BlurFade
                    duration={2}
                    key={entry.image}
                    delay={index * 0.05}
                    inView
                  >
                    <CldImageWrapper
                      src={entry.image}
                      alt={`${entry.version} visual`}
                      className="mt-8 w-full rounded-lg object-cover"
                      preset="medium"
                      width={800}
                      height={400}
                    />
                  </BlurFade>
                )}
                {entry.button && (
                  <Button
                    variant="link"
                    className="mt-4 self-end text-foreground"
                    asChild
                  >
                    <LinkPreview
                      url={entry.button.url}
                      className="font-semibold italic"
                    >
                      <div className="flex items-center">
                        {entry.button.text}
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </LinkPreview>{" "}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Timeline };
