"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { useConstantsQuery, SITE as FALLBACK_SITE } from "@/features/constants";
import { useConstantsStore } from "@/features/constants/store/constants-store";
import {
  useProjectsQuery,
  FEATURED_PROJECTS as FALLBACK_FEATURED_PROJECTS,
} from "@/features/projects";
import { useProjectsStore } from "@/features/projects/store/projects-store";
import { getFeaturedItems } from "@/lib/filtering";
import { ContentState } from "@/components/ui/content-state";
import { resolveDataState } from "@/lib/state/resolve-data-state";
import { useLocale } from "@/components/providers/locale-provider";

import { RainbowButton } from "../magicui/rainbow-button";
import { HeadingWithIcon } from "../ui/heading";

const hasValidImage = (image: string | undefined | null): boolean => {
  return (
    typeof image === "string" &&
    image.trim() !== "" &&
    image !== "null" &&
    image !== "undefined"
  );
};

interface ProjectsProps {
  title?: string;
  description?: string;
}

const FeaturedProjects = (props: ProjectsProps) => {
  const { content } = useLocale();
  // Fetch constants from database
  const { data: constantsData, isLoading: constantsLoading } =
    useConstantsQuery();
  const storeSiteConfig = useConstantsStore((state) => state.siteConfig);

  // Fetch projects from database
  const {
    data: projectsData,
    isLoading: projectsLoading,
    error: projectsError,
    refetch,
  } = useProjectsQuery({
    public: true,
    featured: true,
  });
  const storeProjects = useProjectsStore((state) => state.items);

  // Use query data, store data, or fallback
  const siteConfig = constantsData?.siteConfig || storeSiteConfig;
  const projects = projectsData?.length
    ? projectsData
    : storeProjects.length > 0
      ? storeProjects
      : FALLBACK_FEATURED_PROJECTS;

  // Get top 5 featured projects with images, sorted by priority
  const featuredProjects = getFeaturedItems(projects, 5).filter((project) => {
    return hasValidImage(project.image);
  });

  const title =
    props.title ||
    content.sections.projects.title ||
    siteConfig?.section?.featuredProject?.title ||
    FALLBACK_SITE.section.featuredProject.title;

  const description =
    props.description ||
    content.sections.projects.description ||
    siteConfig?.section?.featuredProject?.description ||
    FALLBACK_SITE.section.featuredProject.description;

  const icon =
    siteConfig?.section?.featuredProject?.icon ||
    FALLBACK_SITE.section.featuredProject.icon;

  const dataState = resolveDataState({
    itemCount: featuredProjects.length,
    isLoading: constantsLoading || projectsLoading,
    error: projectsError,
  });
  if (dataState !== "available") {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={dataState}
            section={content.sections.projects.title}
            onRetry={dataState === "error" ? () => void refetch() : undefined}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="container grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="flex flex-col justify-between lg:col-span-1">
          <div>
            <HeadingWithIcon
              icon={icon}
              className="text-foreground mb-4 text-6xl font-semibold md:text-6xl"
            >
              {title}
            </HeadingWithIcon>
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
              href={project.url}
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
                href={project.url}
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
