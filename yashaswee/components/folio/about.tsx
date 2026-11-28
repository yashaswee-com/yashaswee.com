"use client";

import React, { useEffect, useRef, useState } from "react";
import { themes } from "github-contributions-canvas";
import { FaDownload } from "react-icons/fa";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import {
  useProjectsQuery,
  FEATURED_PROJECTS as FALLBACK_FEATURED_PROJECTS,
} from "@/features/projects";
import { useProjectsStore } from "@/features/projects/store/projects-store";
import { useLocale } from "@/components/providers/locale-provider";
import { config } from "@/lib/config";
import { ContentState } from "@/components/ui/content-state";
import { DataState } from "@/lib/enums";

import { AudioButton } from "../ui/audio-button";
import { AvatarGroup, AvatarGroupTooltip } from "../ui/shadcn-io/avatar-group";
import { CldImageWrapper } from "../ui/cld-image";
import { LoadingSkeleton } from "../ui/loading";

// GitHub contributions card (adapted from github-contributions-chart)

// Wrapper component to conditionally render GitHub contributions card
const GitHubContributionsCard = () => {
  const { content } = useLocale();
  const [shouldRender, setShouldRender] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    // Check if the API is working by making a test request
    fetch(
      `/api/github-contributions?username=${encodeURIComponent(
        config.brand.githubUsername
      )}`
    )
      .then((res) => res.json())
      .then((json) => {
        if (json && json.years && !json.error) {
          setShouldRender(true);
        } else {
          setHasError(true);
        }
        setIsLoading(false);
        return undefined;
      })
      .catch(() => {
        setHasError(true);
        setIsLoading(false);
      });
  }, []);

  if (hasError) {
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
  if (isLoading || !shouldRender) {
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
              username={config.brand.githubUsername}
              themeName="standard"
              onReady={() => setCanvasReady(true)}
              onError={() => setHasError(true)}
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
  const storeProjects = useProjectsStore((state) => state.items);

  // Use query data, store data, or fallback
  const featuredProjects =
    projectsData ||
    (storeProjects.length > 0
      ? storeProjects.filter((p) => p.featured)
      : FALLBACK_FEATURED_PROJECTS);

  return (
    <section className="py-8">
      <div className="container">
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
              alt="I hail from Uttar Pradesh"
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
              alt="I hail from Uttar Pradesh"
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
                        href={project?.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        key={project.id}
                      >
                        <Avatar className="size-12 border-3 border-background">
                          <AvatarImage src={project.icon} />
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
  username: string;
  themeName: ThemeName;
  onReady?: () => void;
  onError?: () => void;
}> = ({ username, themeName, onReady, onError }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [data, setData] = useState<{
    years?: Array<{ year: string | number }>;
    contributions?: Array<{ date: string }>;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [canvasDimensions, setCanvasDimensions] = useState<{
    width: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `/api/github-contributions?username=${encodeURIComponent(username)}`,
      { signal: controller.signal }
    )
      .then((res) => res.json())
      .then((json) => {
        if (!json || !json.years) {
          setError("Could not load contributions");
          setIsLoading(false);
          onError?.();
          return undefined;
        }
        setData(json);
        setIsLoading(false);
        setError(null);
        return undefined;
      })
      .catch((err) => {
        // Ignore abort errors (they're expected during cleanup)
        if (err.name === "AbortError" || err instanceof DOMException) {
          return undefined;
        }
        console.error("Failed to fetch contributions:", err);
        setError("Failed to load contributions");
        setIsLoading(false);
        onError?.();
        return undefined;
      });
    return () => controller.abort();
  }, [username, onError]);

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

        // Filter data for 2025 only - check both string and number formats
        const filteredData = {
          years: Array.isArray(data.years)
            ? data.years.filter(
                (year: { year: string | number }) =>
                  String(year.year) === "2025" || year.year === 2025
              )
            : [],
          contributions: Array.isArray(data.contributions)
            ? data.contributions.filter(
                (contrib: { date?: string }) =>
                  contrib.date && String(contrib.date).startsWith("2025-")
              )
            : [],
        };

        // If no 2025 data, try to show the most recent year instead
        if (
          filteredData.years.length === 0 ||
          filteredData.contributions.length === 0
        ) {
          // Fallback: use all data if 2025 doesn't exist
          console.log("No 2025 data found, using all available data", {
            availableYears: data.years?.map(
              (y: { year: string | number }) => y.year
            ),
            totalContributions: data.contributions?.length,
          });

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
        console.error("Error drawing contributions:", err);
        setError("Failed to render contributions chart");
        onError?.();
      }
    };
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, themeName, username]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Loading contributions...
        </p>
      </div>
    );
  }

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
