"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import { SITE } from "@/features/constants";
import { getPublicItems } from "@/lib/filtering";
import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { TechnologyItem } from "@/types";
import { LinkPreview } from "@/components/aceternity/link-preview";
import { HeadingWithIcon } from "@/components/ui/heading";
import { ContentState } from "@/components/ui/content-state";
import { resolveCollectionData } from "@/lib/state/resolve-data-state";
import { useLocale } from "@/components/providers/locale-provider";
import { DataState } from "@/lib/enums";

import { TECHNOLOGIES } from "../data/technology";
import { useTechnologyQuery } from "../hooks/use-technology-query";

// Mapping technology names to Devicon class names
const getDeviconClass = (iconName: string): string | null => {
  const iconMap: Record<string, string> = {
    react: "devicon-react-original",
    nextjs: "devicon-nextjs-plain",
    nodejs: "devicon-nodejs-plain",
    mongodb: "devicon-mongodb-plain",
    docker: "devicon-docker-plain",
    gsap: "devicon-gsap-original",
    firebase: "devicon-firebase-plain",
    postgresql: "devicon-postgresql-plain",
    aws: "devicon-amazonwebservices-original",
    gcp: "devicon-googlecloud-plain",
    redis: "devicon-redis-plain",
    python: "devicon-python-plain",
    java: "devicon-java-plain",
    tanstack: "devicon-tanstack-plain",
    node: "devicon-nodejs-plain",
    langgraph: "devicon-langgraph-original",
    langchain: "devicon-langchain-original",
    typescript: "devicon-typescript-plain",
    tailwindcss: "devicon-tailwindcss-plain",
    javascript: "devicon-javascript-plain",
    html: "devicon-html5-plain",
    css: "devicon-css3-plain",
    git: "devicon-git-plain",
    github: "devicon-github-original",
    vscode: "devicon-vscode-plain",
    npm: "devicon-npm-original-wordmark",
    yarn: "devicon-yarn-plain",
    webpack: "devicon-webpack-plain",
    babel: "devicon-babel-plain",
    sass: "devicon-sass-original",
    less: "devicon-less-plain-wordmark",
    jquery: "devicon-jquery-plain",
    angular: "devicon-angular-plain",
    vue: "devicon-vuejs-plain",
    svelte: "devicon-svelte-plain",
    express: "devicon-express-original",
    fastapi: "devicon-fastapi-plain",
    django: "devicon-django-plain",
    flask: "devicon-flask-original",
    rails: "devicon-rails-plain",
    laravel: "devicon-laravel-plain",
    php: "devicon-php-plain",
    ruby: "devicon-ruby-plain",
    go: "devicon-go-original",
    rust: "devicon-rust-plain",
    cpp: "devicon-cplusplus-plain",
    csharp: "devicon-csharp-plain",
    kotlin: "devicon-kotlin-plain",
    swift: "devicon-swift-plain",
    android: "devicon-android-plain",
    ios: "devicon-apple-original",
    linux: "devicon-linux-plain",
    ubuntu: "devicon-ubuntu-plain",
    windows: "devicon-windows8-original",
    macos: "devicon-apple-original",
  };

  return iconMap[iconName] || null;
};

// Icon component that handles both Devicon and fallback
const TechnologyIcon = ({
  iconName,
  label,
}: {
  iconName: string;
  label: string;
}) => {
  const iconClass = getDeviconClass(iconName);

  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
      {iconClass ? (
        <img
          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${iconClass.replace(/^devicon-(.+)-(original|plain)(-wordmark)?$/, "$1")}/${iconClass.replace(/^devicon-/, "")}.svg`}
          alt=""
          width={24}
          height={24}
          loading="lazy"
          className="size-6"
        />
      ) : (
        <span className="text-white font-semibold text-lg">
          {label.charAt(0).toUpperCase()}
        </span>
      )}
    </div>
  );
};

export interface TechnologyProps {
  technologies?: TechnologyItem[];
  title?: string;
  description?: string;
}

const Technology = ({
  technologies: propTechnologies,
  title,
  description,
}: TechnologyProps) => {
  const { content } = useLocale();
  // Use TanStack Query to fetch technologies
  const {
    data: queryData,
    isLoading: queryLoading,
    error: queryError,
    refetch,
  } = useTechnologyQuery({
    public: true,
    enabled: !propTechnologies, // Only fetch if technologies not provided as props
  });

  const { items: technologies, state: dataState } = resolveCollectionData({
    provided: propTechnologies,
    queryData,
    fallback: TECHNOLOGIES,
    isLoading: queryLoading,
    error: queryError,
  });

  // Log query results for debugging
  useEffect(() => {
    if (queryData && queryData.length > 0) {
      console.log("[OK] Technologies loaded from Supabase:", queryData.length);
    }
    if (queryError) {
      console.error(
        "[ERROR] Error loading technologies from database:",
        queryError
      );
    }
  }, [queryData, queryError]);

  // Filter technologies using the three-level filtering system
  const filteredTechnologies = getPublicItems(technologies);

  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
    };
    updateSelection();
    carouselApi.on("select", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);

  const contentState =
    filteredTechnologies.length === 0 && dataState === DataState.Available
      ? DataState.Empty
      : dataState;
  if (
    contentState !== DataState.Available &&
    contentState !== DataState.Stale
  ) {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={contentState}
            section={content.sections.technology.title}
            onRetry={
              contentState === DataState.Error
                ? () => void refetch()
                : undefined
            }
          />
        </div>
      </section>
    );
  }

  // Filter featured technologies for display
  const featuredTechnologies = filteredTechnologies.filter(
    (tech) => tech.featured
  );

  return (
    <section className="py-8">
      <div className="container">
        <div className="mb-8 flex flex-col justify-between md:mb-14 md:flex-row md:items-end lg:mb-16">
          <div>
            <HeadingWithIcon
              icon={SITE.section.technology.icon}
              className="mb-3 text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6"
            >
              {title ?? content.sections.technology.title}
            </HeadingWithIcon>
            <p className="mb-4 text-muted-foreground italic">
              {description ?? content.sections.technology.description}
            </p>
          </div>
          <div className="mt-8 flex shrink-0 items-center justify-start gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                carouselApi?.scrollPrev();
              }}
              disabled={!canScrollPrev}
              className="disabled:pointer-events-auto"
              aria-label="Previous technology"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                carouselApi?.scrollNext();
              }}
              disabled={!canScrollNext}
              className="disabled:pointer-events-auto"
              aria-label="Next technology"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>
      <div className="w-full max-w-full">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
          className="relative w-full max-w-full md:left-[-1rem]"
        >
          <CarouselContent className="hide-scrollbar w-full max-w-full md:-mr-4 md:ml-8 2xl:ml-[max(8rem,calc(50vw-700px+1rem))] 2xl:mr-[max(0rem,calc(50vw-700px-1rem))] pl-16">
            {featuredTechnologies.map((tech) => (
              <CarouselItem key={tech.id} className="ml-8 md:max-w-[400px]">
                <div className="group rounded-md border border-border p-6 h-full">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <TechnologyIcon iconName={tech.icon} label={tech.label} />
                      <span className="text-sm font-medium text-muted-foreground">
                        {tech.label}
                      </span>
                    </div>
                    <ArrowUpRight className="size-4 -translate-x-2 translate-y-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                  </div>
                  <div className="mt-4">
                    <h3 className="mb-1 font-semibold">
                      <LinkPreview
                        url={tech.href}
                        className="mb-1 font-semibold text-primary"
                      >
                        {tech.label}
                      </LinkPreview>{" "}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {tech.description}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export { Technology };
