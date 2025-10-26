"use client";

import React, { useEffect, useRef, useState } from "react";
import { themes } from "github-contributions-canvas";
import { FaDownload } from "react-icons/fa";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { FEATURED_PROJECTS } from "@/data/project";

import { AudioButton } from "../ui/audio-button";
import { AvatarGroup, AvatarGroupTooltip } from "../ui/shadcn-io/avatar-group";
import { CldImageWrapper } from "../ui/cld-image";

// GitHub contributions card (adapted from github-contributions-chart)

// Wrapper component to conditionally render GitHub contributions card
const GitHubContributionsCard = () => {
  const [shouldRender, setShouldRender] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if the API is working by making a test request
    fetch("/api/github-contributions?username=career-yashaswee")
      .then((res) => res.json())
      .then((json) => {
        if (json && json.years && !json.error) {
          setShouldRender(true);
        }
        return;
        setIsLoading(false);
      })
      .catch(() => {
        setShouldRender(false);
        setIsLoading(false);
      });
  }, []);

  // Don't render anything while loading or if API fails
  if (isLoading || !shouldRender) {
    return null;
  }

  return (
    <Card className="relative col-span-1 h-[360px] rounded-3xl md:col-span-4 md:row-span-2 md:h-[400px] lg:col-span-8">
      <CardContent className="flex h-full flex-col justify-between p-6">
        <ContributionsCanvas username="career-yashaswee" themeName="standard" />
      </CardContent>
    </Card>
  );
};

const About = () => {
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

          {FEATURED_PROJECTS.length > 0 && (
            <Card className="relative col-span-1 h-60 rounded-3xl md:col-span-2 md:row-span-1 md:h-[300px] lg:col-span-3">
              <CardContent className="flex h-full flex-col items-center justify-center p-6">
                <div className="mb-3">
                  <span className="text-4xl font-semibold md:text-3xl lg:text-4xl">
                    {FEATURED_PROJECTS.length}
                  </span>
                </div>
                <p className="text-muted-foreground mb-4 text-left text-sm md:text-sm italic">
                  Professional Competition Winning Projects
                </p>
                <div className="flex -space-x-2">
                  <AvatarGroup variant="motion" className="h-12 -space-x-3">
                    {FEATURED_PROJECTS.map((project) => (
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
                Check out my Resume
              </p>
              <AudioButton asChild>
                <a href="/Yashaswee_Kesharwani_CV.pdf" download>
                  Download Resume <FaDownload />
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
}> = ({ username, themeName }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [data, setData] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  console.log("contributions");
  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `/api/github-contributions?username=${encodeURIComponent(username)}`,
      { signal: controller.signal }
    )
      .then((res) => res.json())
      .then((json) => {
        // eslint-disable-next-line promise/always-return
        if (!json || !json.years) {
          setError("Could not load contributions");
          setIsLoading(false);
          return;
        }
        setData(json);
        setIsLoading(false);
      })
      .catch(() => {
        setError("Failed to load contributions");
        setIsLoading(false);
      });
    return () => controller.abort();
  }, [username]);

  useEffect(() => {
    const draw = async () => {
      if (!canvasRef.current || !data) return;
      const { drawContributions } = await import("github-contributions-canvas");
      drawContributions(canvasRef.current, {
        data,
        username,
        themeName,
        footerText: "",
      });
    };
    draw();
  }, [data, themeName, username]);

  // Return null if there's an error or still loading
  if (error || isLoading) {
    return null;
  }
  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex-1 overflow-auto">
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>
    </div>
  );
};
