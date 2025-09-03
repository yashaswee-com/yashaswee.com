import { MoveRight } from "lucide-react";
import React from "react";

import { TextAnimate } from "../magicui/text-animate";

import { CldImageWrapper, CldLogoImage } from "@/components/ui/cld-image";
import { ACHIEVEMENTS } from "@/data/achievements";
import { SITE } from "@/data/constants";
interface AchievementItem {
  logo: string;
  company: string;
  tags: string;
  title: string;
  subtitle: string;
  image: string;
  link?: string;
}

interface FeaturedAchievementsProps {
  featuredAchievement?: AchievementItem;
  achievements?: AchievementItem[];
  title?: string;
  description?: string;
}

// Helper function to check if image URL is valid
const hasValidImage = (image: string): boolean => {
  return (
    typeof image === "string" &&
    image.trim() !== "" &&
    image !== "null" &&
    image !== "undefined"
  );
};

// Convert achievement to achievement item
const achievementToItem = (achievement: {
  category?: string;
  year?: number;
  title: string;
  tagline: string;
  image?: string;
}): AchievementItem => {
  return {
    logo: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/block-1.svg", // Default logo
    company: achievement.category || "Achievement",
    tags: `${achievement.category?.toUpperCase()} / ${achievement.year}`,
    title: achievement.title,
    subtitle: achievement.tagline,
    image:
      achievement.image && hasValidImage(achievement.image)
        ? achievement.image
        : "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    link: "#", // Default link
  };
};

// Get featured and non-featured achievements
const getFeaturedAndNonFeatured = () => {
  const featured = ACHIEVEMENTS.filter((achievement) => {
    const isFeatured = achievement.featured === true || achievement.featured;
    return isFeatured;
  }).sort((a, b) => a.priority - b.priority);

  const nonFeatured = ACHIEVEMENTS.filter((achievement) => {
    const isFeatured = achievement.featured === true || achievement.featured;
    return !isFeatured;
  }).sort((a, b) => a.priority - b.priority);

  return { featured, nonFeatured };
};

const defaultFeaturedAchievement: AchievementItem = {
  logo: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/block-1.svg",
  company: "Acme",
  tags: "ARTIFICIAL INTELLIGENCE / ENTERPRISE SOLUTIONS",
  title: "Workflow Automation for the Digital Age.",
  subtitle: "How to automate your workflow with AI.",
  image:
    "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
  link: "https://shadcnblocks.com",
};

const defaultAchievements: AchievementItem[] = [
  {
    logo: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/block-2.svg",
    company: "Super",
    tags: "DATA MIGRATION / SOFTWARE SOLUTIONS",
    title: "Enhance data migration with AI.",
    subtitle: "A data migration platform toward a data-driven future.",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    link: "https://shadcnblocks.com",
  },
  {
    logo: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/block-3.svg",
    company: "Advent",
    tags: "ARTIFICIAL INTELLIGENCE / DATA SOLUTIONS",
    title: "Strategic AI for a future-proof business.",
    subtitle: "Mastering AI for more efficient operations.",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    link: "https://shadcnblocks.com",
  },
];

const FeaturedAchievements = ({
  title = SITE.section.achievement.title,
  description = SITE.section.achievement.description,
  featuredAchievement,
  achievements,
}: FeaturedAchievementsProps) => {
  // Get achievements data
  const { featured, nonFeatured } = getFeaturedAndNonFeatured();

  // Use provided props or fall back to achievements data
  const finalFeaturedAchievement =
    featuredAchievement ||
    (featured.length > 0
      ? achievementToItem(featured[0])
      : defaultFeaturedAchievement);

  const finalAchievements =
    achievements ||
    (nonFeatured.length >= 2
      ? nonFeatured.slice(0, 2).map(achievementToItem)
      : defaultAchievements);

  return (
    <section className="py-8">
      <div className="container">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl">
            <TextAnimate animation="blurInUp" by="character" once>
              {title}
            </TextAnimate>
          </h2>
          <p className="max-w-lg text-muted-foreground">{description}</p>
        </div>
        <div className="border-border border">
          <a
            href={finalFeaturedAchievement.link || "#"}
            className="hover:bg-muted/40 group grid gap-4 overflow-hidden px-6 transition-colors duration-500 ease-out lg:grid-cols-2 xl:px-28"
          >
            <div className="flex flex-col justify-between gap-4 pt-8 md:pt-16 lg:pb-16">
              <div className="flex items-center gap-2 text-2xl font-medium">
                <CldLogoImage
                  src={finalFeaturedAchievement.logo}
                  alt="logo"
                  className="h-9"
                />
                {finalFeaturedAchievement.company}
              </div>
              <div>
                <span className="text-muted-foreground text-xs sm:text-sm">
                  {finalFeaturedAchievement.tags}
                </span>
                <h2 className="mb-5 mt-4 text-balance text-2xl font-semibold sm:text-3xl sm:leading-10">
                  {finalFeaturedAchievement.title}
                  <span className="text-primary group-hover:text-primary/70 font-medium transition-colors duration-500 ease-out italic">
                    {" "}
                    {finalFeaturedAchievement.subtitle}
                  </span>
                </h2>
                <div className="flex items-center gap-2 font-medium">
                  Read case study
                  <MoveRight className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1" />
                </div>
              </div>
            </div>
            <div className="relative isolate py-16">
              <div className="border-border bg-background relative isolate h-full border p-2">
                <div className="h-full overflow-hidden">
                  <CldImageWrapper
                    src={
                      finalFeaturedAchievement.image ||
                      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756106041/india-skill-fa_tzrwx4.png"
                    }
                    alt={finalFeaturedAchievement.title}
                    className="aspect-14/9 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    preset="medium"
                    width={800}
                    height={600}
                  />
                </div>
              </div>
            </div>
          </a>
          <div className="border-border flex border-t">
            <div className="hidden w-28 shrink-0 bg-[radial-gradient(var(--muted-foreground)_1px,transparent_1px)] opacity-15 [background-size:10px_10px] xl:block"></div>
            <div className="grid lg:grid-cols-2">
              {finalAchievements.map((item, idx) => (
                <a
                  key={item.company}
                  href={item.link || "#"}
                  className={`border-border bg-background hover:bg-muted/40 group flex flex-col justify-between gap-12 px-6 py-8 transition-colors duration-500 ease-out md:py-16 lg:pb-16 xl:gap-16 ${
                    idx === 0
                      ? "xl:border-l xl:pl-8"
                      : "border-t lg:border-l lg:border-t-0 xl:border-r xl:pl-8"
                  }`}
                >
                  <div className="flex items-center gap-2 text-2xl font-medium">
                    <CldLogoImage src={item.logo} alt="logo" className="h-9" />
                    {item.company}
                  </div>
                  <div>
                    <span className="text-muted-foreground text-xs sm:text-sm">
                      {item.tags}
                    </span>
                    <h2 className="mb-5 mt-4 text-balance text-2xl font-semibold sm:text-3xl sm:leading-10">
                      {item.title}
                      <span className="text-primary group-hover:text-primary/70 font-medium transition-colors duration-500 ease-out italic text-primary ">
                        {" "}
                        {item.subtitle}
                      </span>
                    </h2>
                    <div className="flex items-center gap-2 font-medium">
                      Read case study
                      <MoveRight className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
            <div className="hidden w-28 shrink-0 bg-[radial-gradient(var(--muted-foreground)_1px,transparent_1px)] opacity-15 [background-size:10px_10px] xl:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { FeaturedAchievements };
