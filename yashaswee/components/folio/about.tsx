"use client";

import React, { useEffect, useRef, useState } from "react";
import { themes } from "github-contributions-canvas";

import { FaDownload } from "@/components/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import {
  useProjectsQuery,
  FEATURED_PROJECTS as FALLBACK_FEATURED_PROJECTS,
} from "@/features/projects";
import { useLocale } from "@/components/providers/locale-provider";
import { config } from "@/lib/config";
import { ContentState } from "@/components/ui/content-state";
import { DataState } from "@/lib/enums";
import { useGitHubContributions } from "@/hooks/use-github-contributions";
import type { ContributionData, YearData } from "@/lib/github/fetch";
import { createLogger } from "@/lib/logger";
import { projectSlug } from "@/lib/portfolio/project-routes";

import { AudioButton } from "../ui/audio-button";
import { AvatarGroup, AvatarGroupTooltip } from "../ui/shadcn-io/avatar-group";
import { CldImageWrapper } from "../ui/cld-image";
import { LoadingSkeleton } from "../ui/loading";

const logger = createLogger({ module: "components/folio/about" });

// GitHub contributions card (adapted from github-contributions-chart)

// Wrapper component to conditionally render GitHub contributions card
const GitHubContributionsCard = () => {
  const { content } = useLocale();
  const { data, isLoading, error } = useGitHubContributions(
    config.brand.githubUsername
  );
  const [canvasReady, setCanvasReady] = useState(false);
  const [canvasError, setCanvasError] = useState(false);

  if (error || canvasError) {
    return (
      <Card className="col-span-1 rounded-3xl md:col-span-4 lg:col-span-8">
        <CardContent className="p-6">
          <ContentState
            state={DataState.Error}
            section={content.about.contributions}
            message={content.about.contributionsError}
          />
        </CardContent>
      </Card>
    );
  }

  // Show skeleton while loading
  if (isLoading || !data) {
    return (
      <Card className="relative col-span-1 rounded-3xl md:col-span-4 md:row-span-2 lg:col-span-8">
        <CardContent className="flex flex-col p-6">
          <div className="mb-2">
            <LoadingSkeleton className="h-5 w-48" />
          </div>
          <div className="w-full" style={{ aspectRatio: "3.06" }}>
            <LoadingSkeleton className="h-full w-full rounded-lg" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="relative col-span-1 rounded-3xl md:col-span-4 md:row-span-2 lg:col-span-8">
      <CardContent className="flex flex-col p-6">
        <div className="mb-2">
          <h3 className="text-sm font-semibold text-muted-foreground">
            {content.about.contributions}
          </h3>
        </div>
        <div className="w-full">
          {!canvasReady && (
            <div className="w-full" style={{ aspectRatio: "3.06" }}>
              <LoadingSkeleton className="h-full w-full rounded-lg" />
            </div>
          )}
          <div className={canvasReady ? "block" : "hidden"}>
            <ContributionsCanvas
              data={data}
              username={config.brand.githubUsername}
              themeName="standard"
              onReady={() => setCanvasReady(true)}
              onError={() => setCanvasError(true)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const About = () => {
  const { content } = useLocale();
  // Fetch projects from database
  const { data: projectsData } = useProjectsQuery({
    public: true,
    featured: true,
  });
  const featuredProjects =
    projectsData === undefined ? FALLBACK_FEATURED_PROJECTS : projectsData;

  return (
    <section className="py-8">
      <div className="container">
        <div className="mb-10 max-w-4xl">
          <h2 className="text-3xl font-semibold md:text-4xl">
            About Yashaswee Kesharwani
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Yashaswee is a full-stack and AI software engineer based in
            Phagwara, India. He has completed a B.Tech. in Computer Science and
            Engineering, continues a B.S. in Data Science at IIT Madras, and is
            open to software engineering roles and technical collaborations.
          </p>
          <p className="mt-3 text-muted-foreground">
            His experience includes founding Final Take (Data First Marketing),
            leading a 105-plus member team at Wissen, contributing to open
            source, and building award-winning products for education,
            accessibility, design, and developer tooling.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          <Card className="bg-primary dark:bg-background relative h-60 overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 md:h-[400px] lg:col-span-4 lg:h-full py-0">
            {/* <FlickeringGrid
              className="absolute inset-0 h-full w-full"
              squareSize={4}
              gridGap={6}
              flickerChance={0.3}
              color="rgb(255, 255, 255)"
              maxOpacity={0.1}
            /> */}
            <CldImageWrapper
              src="https://res.cloudinary.com/dmkku8emk/image/upload/v1756932638/internnation_zt3lkl.png"
              alt="Yashaswee representing students at InternNation"
              className="absolute inset-0 h-full w-full object-cover object-top"
              preset="medium"
              priority={true}
            />
            <CardContent className="flex h-full flex-col justify-end p-6">
              {/* <h2 className="text-primary-foreground dark:text-foreground text-left text-lg font-medium">
                I hail from Assam
              </h2> */}
              {/* <div className="absolute left-6 top-6 z-10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 dark:bg-black/20">
                  <Zap className="h-5 w-5 text-white dark:text-white" />
                </div>
              </div> */}
            </CardContent>
          </Card>

          <Card className="bg-primary dark:bg-background relative h-60 overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 md:h-[400px] lg:col-span-4 lg:h-full py-0">
            <CldImageWrapper
              src="https://res.cloudinary.com/dmkku8emk/image/upload/v1756932605/wissen_mmypg6.png"
              alt="Yashaswee with the Wissen student organization"
              className="absolute inset-0 h-full w-full object-cover object-top"
              preset="medium"
              priority={true}
            />
          </Card>

          {/* <Card className="border-border relative h-60 overflow-hidden rounded-3xl border md:col-span-2 md:row-span-2 md:h-[400px] lg:col-span-4 lg:h-[600px]">
            <CldImageWrapper
              src="https://res.cloudinary.com/dmkku8emk/image/upload/v1756108939/i-come-from_bsijau.png"
              alt="I hail from Assam"
              className="absolute inset-0 h-full w-full object-cover"
              preset="medium"
              priority={true}
            />

            <CardContent className="z-10 flex h-full flex-col justify-end p-6">
              <h2 className="text-primary-foreground dark:text-foreground text-left text-lg font-medium">
                I hail from Assam
              </h2>
              <div className="absolute left-6 top-6 z-10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 dark:bg-black/20">
                  <Zap className="h-5 w-5 text-white dark:text-white" />
                </div>
              </div>
            </CardContent>
          </Card> */}

          {/* <Card className="bg-primary dark:bg-background relative h-60 overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 md:h-[400px] lg:col-span-4 lg:h-full">
            <CldImageWrapper
              src="https://res.cloudinary.com/dmkku8emk/image/upload/v1756107866/my-workplace_ymbivs.png"
              alt="Join The Future"
              className="absolute inset-0 h-full w-full object-cover object-bottom"
              preset="large"
              priority={true}
            />
            <CardContent className="flex h-full flex-col justify-end p-6">
              <h2 className="text-primary-foreground dark:text-foreground text-left text-lg font-medium">
                Join The Future.
              </h2>
              <div className="absolute left-6 top-6 z-10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 dark:bg-black/20">
                  <Code className="h-5 w-5 text-white dark:text-white" />
                </div>
              </div>
            </CardContent>
            <BackgroundBeams />
          </Card> */}

          {featuredProjects.length > 0 && (
            <Card className="relative col-span-1 h-60 rounded-3xl md:col-span-2 md:row-span-1 md:h-[300px] lg:col-span-3">
              <CardContent className="flex h-full flex-col items-center justify-center p-6">
                <div className="mb-3">
                  <span className="text-4xl font-semibold md:text-3xl lg:text-4xl">
                    {featuredProjects.length}
                  </span>
                </div>
                <p className="text-muted-foreground mb-4 text-left text-sm md:text-sm italic">
                  {content.about.projects}
                </p>
                <div className="flex -space-x-2">
                  <AvatarGroup variant="motion" className="h-12 -space-x-3">
                    {featuredProjects.map((project) => (
                      <a
                        href={`/projects/${projectSlug(project.title)}`}
                        aria-label={`Open ${project.title}`}
                        key={project.id}
                      >
                        <Avatar className="size-12 border-3 border-background">
                          <AvatarImage
                            src={project.icon}
                            alt={`${project.title} logo`}
                          />
                          <AvatarFallback>
                            {project.title.charAt(0)}
                          </AvatarFallback>
                          <AvatarGroupTooltip className="text-white italic">
                            <p>{project.title}</p>
                            <p className="text-xs">{project.tagline}</p>
                          </AvatarGroupTooltip>
                        </Avatar>
                      </a>
                    ))}
                  </AvatarGroup>
                </div>
              </CardContent>
            </Card>
          )}

          <GitHubContributionsCard />

          <Card className="bg-muted relative col-span-1 h-60 rounded-3xl md:col-span-2 md:row-span-1 md:h-[300px] lg:col-span-4">
            <CardContent className="flex h-full flex-col items-center justify-center p-6">
              <p className="text-muted-foreground mb-4 text-left text-sm md:text-sm italic">
                {content.about.resume}
              </p>
              <AudioButton asChild>
                <a href={config.brand.resumePath} download>
                  {content.about.resumeAction} <FaDownload />
                </a>
              </AudioButton>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export { About };

// Internal component for rendering contributions canvas
type ThemeName = keyof typeof themes;

const ContributionsCanvas: React.FC<{
  data: ContributionData;
  username: string;
  themeName: ThemeName;
  onReady?: () => void;
  onError?: () => void;
}> = ({ data, username, themeName, onReady, onError }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [canvasDimensions, setCanvasDimensions] = useState<{
    width: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    const draw = async () => {
      if (!canvasRef.current || !data) return;

      // Wait a bit to ensure canvas is mounted and has dimensions
      await new Promise((resolve) => setTimeout(resolve, 100));

      if (!canvasRef.current) return;

      try {
        const { drawContributions } = await import(
          "github-contributions-canvas"
        );

        const rawYears = data.years;
        const years: Omit<YearData, "contributions">[] = Array.isArray(rawYears)
          ? (rawYears as Omit<YearData, "contributions">[])
          : Object.values(
              rawYears as Record<string, Omit<YearData, "contributions">>
            );
        const latestYear = years
          .map((year) => String(year.year))
          .sort((a, b) => Number(b) - Number(a))[0];
        const targetYear = years.some(
          (year) => String(year.year) === String(new Date().getFullYear())
        )
          ? String(new Date().getFullYear())
          : latestYear;
        const filteredData = {
          years: years.filter((year) => String(year.year) === targetYear),
          contributions: Array.isArray(data.contributions)
            ? data.contributions.filter(
                (contrib) =>
                  contrib.date &&
                  String(contrib.date).startsWith(`${targetYear}-`)
              )
            : [],
        };

        if (
          filteredData.years.length === 0 ||
          filteredData.contributions.length === 0
        ) {
          // Fallback to the complete series when the current year is absent.
          logger.info(
            {
              availableYears: years.map((year) => year.year),
              totalContributions: Array.isArray(data.contributions)
                ? data.contributions.length
                : Object.keys(data.contributions).length,
            },
            "No current-year data found, using all available data"
          );

          drawContributions(canvasRef.current, {
            data: data as Parameters<typeof drawContributions>[1]["data"],
            username,
            themeName,
            footerText: "",
          });

          // Store canvas dimensions to maintain aspect ratio
          if (canvasRef.current) {
            setCanvasDimensions({
              width: canvasRef.current.width,
              height: canvasRef.current.height,
            });
          }
          setError(null);
          onReady?.();
          return;
        }

        drawContributions(canvasRef.current, {
          data: filteredData as Parameters<typeof drawContributions>[1]["data"],
          username,
          themeName,
          footerText: "",
        });

        // Store canvas dimensions to maintain aspect ratio
        if (canvasRef.current) {
          setCanvasDimensions({
            width: canvasRef.current.width,
            height: canvasRef.current.height,
          });
        }
        setError(null);
        onReady?.();
      } catch (err) {
        logger.error({ err: err }, "Error drawing contributions:");
        setError("Failed to render contributions chart");
        onError?.();
      }
    };
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, themeName, username]);

  // Show error state
  if (error) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <p className="text-sm text-destructive">{error}</p>
      </div>
    );
  }

  // Calculate aspect ratio if we have canvas dimensions
  const aspectRatio = canvasDimensions
    ? canvasDimensions.width / canvasDimensions.height
    : null;

  return (
    <div
      ref={containerRef}
      className="w-full"
      style={
        aspectRatio
          ? {
              aspectRatio: `${aspectRatio}`,
              maxWidth: "100%",
            }
          : { minHeight: "200px" }
      }
    >
      <div className="relative w-full h-full rounded-lg overflow-hidden">
        <canvas
          ref={canvasRef}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            maxWidth: "100%",
            maxHeight: "100%",
          }}
        />
      </div>
    </div>
  );
};
