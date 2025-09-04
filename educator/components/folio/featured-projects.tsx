"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { TextAnimate } from "../magicui/text-animate";
import { RainbowButton } from "../magicui/rainbow-button";

import { Card, CardContent } from "@/components/ui/card";
import { SITE } from "@/data/constants";
import { FEATURED_PROJECTS } from "@/data/project";

const hasValidImage = (image: string | undefined | null): boolean => {
  return (
    typeof image === "string" &&
    image.trim() !== "" &&
    image !== "null" &&
    image !== "undefined"
  );
};

// Get top 5 featured projects with images, sorted by priority
const getTopFeaturedProjects = () => {
  return FEATURED_PROJECTS.filter((project) => {
    const isFeatured = project.featured === true || project.featured;
    return isFeatured && hasValidImage(project.image);
  })
    .sort((a, b) => a.priority - b.priority)
    .slice(0, 5);
};

interface ProjectsProps {
  title?: string;
  description?: string;
}

const FeaturedProjects = ({
  title = SITE.section.featuredProject.title,
  description = SITE.section.featuredProject.description,
}: ProjectsProps) => {
  const featuredProjects = getTopFeaturedProjects();

  // Don't render if no featured projects
  if (!featuredProjects || featuredProjects.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="flex flex-col justify-between lg:col-span-1">
          <div>
            <h2 className="text-foreground mb-4 text-6xl font-semibold md:text-6xl">
              <TextAnimate animation="blurInUp" by="character" once>
                {title}
              </TextAnimate>
            </h2>
            <p className="text-muted-foreground w-72 text-base tracking-tight">
              {description}
            </p>
          </div>
          <RainbowButton variant="outline" className="mt-8 w-fit">
            View All Projects <ArrowUpRight className="ml-2 h-4 w-4" />
          </RainbowButton>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-2">
          {/* Featured Projects - First 2 */}
          {featuredProjects.slice(0, 2).map((project) => (
            <motion.a
              key={project.id}
              href={project.link}
              whileHover={{ opacity: 0.8 }}
              className="group block overflow-hidden rounded-xl"
            >
              <Card className="relative aspect-[3/4] overflow-hidden p-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 h-full w-full object-cover object-top-left"
                />
                <CardContent className="absolute inset-0 flex flex-col justify-start p-6">
                  <div className="pr-4 font-semibold text-white">
                    {project.title}
                  </div>
                  <div className="pr-4 text-sm text-white/80 mt-2">
                    {project.tagline}
                  </div>
                </CardContent>
                <ArrowUpRight className="absolute right-6 top-6 h-6 w-6 text-white transition-transform group-hover:scale-110" />
              </Card>
            </motion.a>
          ))}

          {/* Secondary Projects - Remaining 3 */}
          <div className="col-span-full grid grid-cols-1 gap-4 sm:grid-cols-3">
            {featuredProjects.slice(2).map((project) => (
              <motion.a
                key={project.id}
                href={project.link}
                whileHover={{ opacity: 0.8 }}
                className="group block overflow-hidden rounded-xl"
              >
                <Card className="relative aspect-[4/3] overflow-hidden p-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <CardContent className="absolute inset-0 flex flex-col justify-start p-4">
                    <div className="pr-4 text-sm font-semibold text-white">
                      {project.title}
                    </div>
                    <div className="pr-4 text-xs text-white/80 mt-1">
                      {project.tagline}
                    </div>
                  </CardContent>
                  <ArrowUpRight className="absolute right-4 top-4 h-5 w-5 text-white transition-transform group-hover:scale-110" />
                </Card>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { FeaturedProjects };
