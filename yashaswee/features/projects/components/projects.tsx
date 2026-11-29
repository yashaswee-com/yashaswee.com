"use client";

import { useState } from "react";

import { ExternalLink, Users } from "@/components/icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Project } from "@/types";
import { CldImageWrapper, CldLogoImage } from "@/components/ui/cld-image";
import { getPublicItems } from "@/lib/filtering";
import { formatText } from "@/lib/utils";
import { config } from "@/lib/config";
import HeroVideoDialog from "@/components/magicui/hero-video-dialog";
import {
  AvatarGroup,
  AvatarGroupTooltip,
} from "@/components/ui/shadcn-io/avatar-group";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Status,
  StatusIndicator,
  StatusLabel,
} from "@/components/ui/shadcn-io/status";
import { Badge } from "@/components/ui/badge";
import { ContentState } from "@/components/ui/content-state";
import { DataState, ProjectStatus } from "@/lib/enums";
import { resolveCollectionData } from "@/lib/state/resolve-data-state";
import { useLocale, interpolate } from "@/components/providers/locale-provider";
import { projectSlug } from "@/lib/portfolio/project-routes";

import { useProjectsQuery } from "../hooks/use-projects-query";
import { PROJECTS } from "../data/project";

export interface ProjectProps {
  projects?: Project[];
}

const Projects = ({ projects: projectsProp }: ProjectProps) => {
  const { content } = useLocale();
  // Fetch from database
  const {
    data: dbProjects,
    isLoading,
    error,
    refetch,
  } = useProjectsQuery({ public: true });
  const { items: projects, state: dataState } = resolveCollectionData({
    provided: projectsProp,
    queryData: dbProjects,
    fallback: PROJECTS,
    isLoading,
    error,
  });

  // Filter projects using the three-level filtering system
  const filteredProjects = getPublicItems(projects);

  // Initialize state with default values
  const [activeTabId, setActiveTabId] = useState<string | null>(
    filteredProjects[0]?.id || null
  );
  const [activeImage, setActiveImage] = useState(
    filteredProjects[0]?.thumbnailUrl || filteredProjects[0]?.image || ""
  );

  const contentState =
    filteredProjects.length === 0 && dataState === DataState.Available
      ? DataState.Empty
      : dataState;
  if (
    contentState !== DataState.Available &&
    contentState !== DataState.Stale
  ) {
    const section = content.sections.projects.title;
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={contentState}
            section={section}
            message={interpolate(
              contentState === DataState.Error
                ? content.states.error
                : contentState === DataState.Loading
                  ? content.states.loading
                  : content.states.empty,
              { section }
            )}
            onRetry={
              contentState === DataState.Error
                ? () => void refetch()
                : undefined
            }
            retryLabel={content.states.retry}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="container mx-auto">
        <div className="mb-12 flex w-full items-start justify-between gap-12">
          <div className="w-full md:w-1/2">
            <Accordion type="single" className="w-full" defaultValue="item-1">
              {filteredProjects
                .filter((a) => a.featured)
                .sort((a, b) => a.priority - b.priority)
                .map((tab) => (
                  <AccordionItem key={tab.id} value={`item-${tab.id}`}>
                    <div className="relative">
                      <AccordionTrigger
                        onClick={() => {
                          setActiveImage(tab.thumbnailUrl || tab.image);
                          setActiveTabId(tab.id);
                        }}
                        className="cursor-pointer py-5 pr-20 no-underline! transition [&>svg]:h-4 [&>svg]:w-4"
                      >
                        <span className="flex items-center gap-2 flex-1">
                          {tab.icon && (
                            <CldLogoImage
                              src={tab.icon}
                              alt=""
                              className="size-12"
                            />
                          )}
                          <span
                            className={`text-xl font-semibold ${
                              tab.id === activeTabId
                                ? "text-foreground"
                                : "text-muted-foreground"
                            }`}
                          >
                            {tab.title}
                          </span>
                        </span>
                        <div className="flex flex-wrap items-center justify-end gap-2">
                          <Status
                            status={
                              tab.status === ProjectStatus.Live
                                ? "online"
                                : "ongoing"
                            }
                          >
                            <StatusIndicator />
                            <StatusLabel>{tab.status}</StatusLabel>
                          </Status>
                          {tab.userCount && (
                            <Badge
                              variant="secondary"
                              className="flex items-center gap-1.5 whitespace-nowrap"
                            >
                              <Users className="size-3.5" aria-hidden="true" />
                              {tab.userCount} users
                            </Badge>
                          )}
                        </div>
                      </AccordionTrigger>
                      {tab.status === ProjectStatus.Live && tab.url && (
                        <a
                          href={tab.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${tab.title} in a new tab`}
                          className="text-muted-foreground hover:text-foreground absolute right-8 top-4 flex size-8 items-center justify-center rounded-md transition-colors"
                        >
                          <ExternalLink className="size-5" />
                          <span className="sr-only">
                            Open {tab.title} in a new tab
                          </span>
                        </a>
                      )}
                    </div>
                    <AccordionContent>
                      <AvatarGroup variant="motion" className="h-12 -space-x-3">
                        {tab.technologies?.map((tech, index) => (
                          <Avatar
                            key={index}
                            className="size-12 border-3 border-background"
                          >
                            <AvatarImage
                              src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tech.icon}/${tech.icon}-original.svg`}
                              alt=""
                            />
                            <AvatarFallback>
                              {tech.name.charAt(0)}
                            </AvatarFallback>
                            <AvatarGroupTooltip className="text-white italic">
                              <p>{tech.name}</p>
                            </AvatarGroupTooltip>
                          </Avatar>
                        )) || []}
                      </AvatarGroup>

                      <p className="mt-3 text-muted-foreground">
                        {formatText(
                          tab.description,
                          config.textLengths.projectDescription
                        )}
                      </p>
                      <a
                        href={`/projects/${projectSlug(tab.title)}`}
                        className="mt-3 inline-flex font-medium text-primary underline-offset-4 hover:underline"
                      >
                        Read the {tab.title} case study
                      </a>
                      <Accordion
                        type="single"
                        className="w-full"
                        defaultValue="item-1"
                      >
                        {tab.accordion?.map((acc, index) => (
                          <AccordionItem
                            key={index}
                            value={`item-${tab.id}-acc-${index}}`}
                          >
                            <AccordionTrigger
                              onClick={() => {
                                setActiveTabId(tab.id);
                              }}
                              className="cursor-pointer py-5 no-underline! transition"
                            >
                              <span
                                className={`text-xl font-semibold ${
                                  tab.id === activeTabId
                                    ? "text-foreground"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {formatText(
                                  acc.title,
                                  config.textLengths.medium
                                )}
                              </span>
                            </AccordionTrigger>
                            <AccordionContent>
                              <p className="mt-3 text-muted-foreground">
                                {formatText(
                                  acc.content,
                                  config.textLengths.accordionContent
                                )}
                              </p>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>

                      {tab.image && (
                        <div className="mt-4 md:hidden">
                          <CldImageWrapper
                            src={tab.image}
                            alt={tab.title}
                            className="h-full max-h-80 w-full rounded-md object-cover object-center"
                            preset="medium"
                            width={400}
                            height={320}
                          />
                        </div>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                ))}
            </Accordion>
          </div>
          <div className="relative m-auto hidden w-1/2 overflow-hidden rounded-xl bg-muted md:block">
            {(() => {
              const activeProject = filteredProjects.find(
                (p) => p.id === activeTabId
              );
              if (
                activeProject &&
                activeProject.type === "video" &&
                activeProject.assetUrl &&
                (activeProject.thumbnailUrl || activeProject.image)
              ) {
                return (
                  <div className="pl-4 py-4">
                    <HeroVideoDialog
                      videoSrc={activeProject.assetUrl}
                      thumbnailSrc={
                        activeProject.thumbnailUrl || activeProject.image
                      }
                      thumbnailAlt={activeProject.title}
                      animationStyle="from-center"
                      fullScreen={true}
                      closeButtonPosition="outside"
                      className="w-full"
                    />
                  </div>
                );
              }
              if (!activeImage) {
                return null;
              }
              return (
                <CldImageWrapper
                  src={activeImage}
                  alt="Project preview"
                  className="aspect-4/3 rounded-md object-cover pl-4"
                  preset="medium"
                  width={600}
                  height={450}
                />
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
};

export { Projects };
