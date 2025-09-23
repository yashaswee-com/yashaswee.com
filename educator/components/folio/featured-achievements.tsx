"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { SITE } from "@/data/constants";
import { ACHIEVEMENTS, Achievement } from "@/data/achievements";
import { formatText } from "@/lib/utils";
import { CldImageWrapper } from "@/components/ui/cld-image";
import { config } from "@/lib/config";

import { Status, StatusIndicator, StatusLabel } from "../ui/shadcn-io/status";
import { RainbowButton } from "../magicui/rainbow-button";
import { HeadingWithIcon } from "../ui/heading";
import { Confetti } from "../ui/confetti";

interface FeaturedAchievementsProps {
  heading?: string;
  description?: string;
  buttons?: {
    primary: {
      text: string;
      url: string;
    };
  };
  achievements?: Achievement[];
}
// TODO: Add Achievement Number and Year to this Component
const FeaturedAchievements = ({
  heading = SITE.section.achievement.title,
  description = SITE.section.achievement.description,
  buttons = SITE.section.achievement.buttons,
  achievements = ACHIEVEMENTS,
}: FeaturedAchievementsProps) => {
  const [showConfetti, setShowConfetti] = useState(false);

  const handleCelebrate = () => {
    setShowConfetti(true);
  };

  // Don't render if no achievements
  if (!achievements || achievements.length === 0) {
    return null;
  }
  return (
    <section className="py-8">
      <div className="container max-w-6xl">
        <div className="relative grid gap-16 md:grid-cols-2">
          <div className="top-40 h-fit md:sticky">
            <HeadingWithIcon
              icon={SITE.section.featuredAchievements.icon}
              className="mt-4 mb-6 text-4xl font-semibold md:text-5xl"
            >
              {heading}
            </HeadingWithIcon>
            <p className="font-medium text-muted-foreground md:text-xl">
              {description}
            </p>
            {buttons && (
              <div className="mt-8 flex flex-col gap-4 lg:flex-row">
                <RainbowButton className="gap-2" size="lg" asChild>
                  <a href={buttons.primary.url}>{buttons.primary.text}</a>
                </RainbowButton>
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2"
                  onClick={handleCelebrate}
                >
                  🎉 Celebrate
                </Button>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-12 md:gap-20">
            {achievements
              .slice() // avoid mutating the original array
              .sort((a, b) => b.priority - a.priority)
              .filter((a) => a.featured)
              .map((achievement, index) => (
                <div key={index} className="rounded-xl border p-2">
                  <CldImageWrapper
                    src={achievement.image || "https://placehold.co/600x400"}
                    alt={achievement.title}
                    className="aspect-video w-full rounded-xl border border-dashed object-cover object-top"
                    preset="medium"
                  />
                  <div className="p-6">
                    {achievement.status == "Winner" ||
                    achievement.status == "Top 0.2%" ? (
                      <Status status="granted" className="mb-2">
                        <StatusIndicator />
                        <StatusLabel />
                        in
                        <span className="font-normal">{achievement.date}</span>
                      </Status>
                    ) : null}

                    <h3 className="mb-1 text-2xl font-semibold">
                      {achievement.title}
                      <span className="ml-2 inline-flex select-none items-center gap-1 rounded border bg-muted px-1.5 align-middle font-medium font-mono text-[10px] text-muted-foreground leading-loose">
                        <kbd>{` #${achievement.number}`}</kbd>
                      </span>
                    </h3>

                    <p className="text-muted-foreground">
                      {formatText(
                        achievement.description,
                        config.textLengths.achievementDescription
                      )}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
      <Confetti
        trigger={showConfetti}
        onComplete={() => setShowConfetti(false)}
      />
    </section>
  );
};

export { FeaturedAchievements };
