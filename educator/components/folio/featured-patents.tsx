import { Button } from "@/components/ui/button";
import { SITE } from "@/data/constants";
import { PATENT, Patent } from "@/data/archive/patent";
import { formatText } from "@/lib/utils";
import { CldImageWrapper } from "@/components/ui/cld-image";

import { Status, StatusIndicator, StatusLabel } from "../ui/shadcn-io/status";
import { TextAnimate } from "../magicui/text-animate";
import { RainbowButton } from "../magicui/rainbow-button";

interface FeaturedPatentsProps {
  heading?: string;
  description?: string;
  buttons?: {
    primary: {
      text: string;
      url: string;
    };
    secondary: {
      text: string;
      url: string;
    };
  };
  patents?: Patent[];
}
// TODO: Add Patent Number and Year to this Component
const FeaturedPatents = ({
  heading = SITE.section.featuredPatent.title,
  description = SITE.section.featuredPatent.description,
  buttons = SITE.section.featuredPatent.buttons,
  patents = PATENT,
}: FeaturedPatentsProps) => {
  // Don't render if no patents
  if (!patents || patents.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container max-w-6xl">
        <div className="relative grid gap-16 md:grid-cols-2">
          <div className="top-40 h-fit md:sticky">
            <h2 className="mt-4 mb-6 text-4xl font-semibold md:text-5xl">
              <TextAnimate animation="blurInUp" by="character" once>
                {heading}
              </TextAnimate>
            </h2>
            <p className="font-medium text-muted-foreground md:text-xl">
              {description}
            </p>
            {buttons && (
              <div className="mt-8 flex flex-col gap-4 lg:flex-row">
                <RainbowButton className="gap-2" size="lg" asChild>
                  <a href={buttons.primary.url}>{buttons.primary.text}</a>
                </RainbowButton>
                <Button variant="outline" size="lg" className="gap-2" asChild>
                  <a href={buttons.secondary.url}>{buttons.secondary.text}</a>
                </Button>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-12 md:gap-20">
            {patents
              .slice() // avoid mutating the original array
              .sort((a, b) => b.priority - a.priority)
              .filter((a) => a.featured)
              .map((patent, index) => (
                <div key={index} className="rounded-xl border p-2">
                  <CldImageWrapper
                    src={patent.image}
                    alt={patent.title}
                    className="aspect-video w-full rounded-xl border border-dashed object-cover object-top"
                    preset="medium"
                  />
                  <div className="p-6">
                    {patent.status == "Granted" ? (
                      <Status status="granted" className="mb-2">
                        <StatusIndicator />
                        <StatusLabel />
                        in
                        <span className="font-normal">{patent.year}</span>
                      </Status>
                    ) : null}

                    <h3 className="mb-1 text-2xl font-semibold">
                      {patent.title}
                      <span className="ml-2 inline-flex select-none items-center gap-1 rounded border bg-muted px-1.5 align-middle font-medium font-mono text-[10px] text-muted-foreground leading-loose">
                        <kbd>{` #${patent.number}`}</kbd>
                      </span>
                    </h3>

                    <p className="text-muted-foreground">
                      {formatText(patent.description, 200)}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { FeaturedPatents };
