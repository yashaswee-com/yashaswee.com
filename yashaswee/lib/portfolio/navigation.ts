import { fetchAchievementsServer } from "@/features/achievements";
import { fetchConstantsServer } from "@/features/constants";
import { fetchHighlightsServer } from "@/features/highlights";
import { fetchProjectsServer } from "@/features/projects";
import { ProjectStatus } from "@/lib/enums";
import { isSupabaseServerConfigured } from "@/lib/supabase";

import type { PortfolioNavigationSummary, ResourceState } from "./types";

function settle<Item>(
  result: PromiseSettledResult<Item[]>,
  disabled: boolean
): ResourceState<Item> {
  if (disabled) return { status: "disabled", items: [] };
  if (result.status === "fulfilled") {
    return { status: "available", items: result.value };
  }
  return {
    status: "error",
    items: [],
    message: result.reason instanceof Error ? result.reason.message : "Failed",
  };
}

export async function getPortfolioNavigation(): Promise<PortfolioNavigationSummary> {
  const disabled = !isSupabaseServerConfigured();
  if (disabled) {
    return {
      person: { status: "disabled", items: [] },
      site: { status: "disabled", items: [] },
      projects: { status: "disabled", items: [] },
      highlights: { status: "disabled", items: [] },
      achievements: { status: "disabled", items: [] },
    };
  }

  const [constants, projects, highlights, achievements] =
    await Promise.allSettled([
      fetchConstantsServer(),
      fetchProjectsServer({
        public: true,
        featured: true,
        status: ProjectStatus.Live,
        limit: 8,
      }),
      fetchHighlightsServer({ public: true, featured: true, limit: 8 }),
      fetchAchievementsServer({ public: true, featured: true, limit: 8 }),
    ]);

  const person =
    constants.status === "fulfilled" && constants.value.person
      ? [
          {
            fullName: constants.value.person.fullName,
            image: constants.value.person.image,
            socialLinks: constants.value.person.socialLinks,
          },
        ]
      : [];
  const site =
    constants.status === "fulfilled" && constants.value.siteConfig
      ? [{ url: constants.value.siteConfig.url }]
      : [];

  const constantsError =
    constants.status === "rejected"
      ? constants.reason instanceof Error
        ? constants.reason.message
        : "Constants failed"
      : undefined;

  return {
    person: constantsError
      ? { status: "error", items: [], message: constantsError }
      : { status: "available", items: person },
    site: constantsError
      ? { status: "error", items: [], message: constantsError }
      : { status: "available", items: site },
    projects: settle(
      projects.status === "fulfilled"
        ? {
            status: "fulfilled",
            value: projects.value.map((project) => ({
              id: project.id,
              title: project.title,
              description: project.description,
              tagline: project.tagline,
              image: project.image,
              icon: project.icon,
              url: project.url,
              status: project.status,
              featured: project.featured,
            })),
          }
        : projects,
      disabled
    ),
    highlights: settle(highlights, disabled),
    achievements: settle(achievements, disabled),
  };
}
