import { fetchAchievementsServer } from "@/features/achievements";
import { fetchConstantsServer } from "@/features/constants";
import { fetchHighlightsServer } from "@/features/highlights";
import { fetchProjectsServer } from "@/features/projects";
import { ProjectStatus } from "@/lib/enums";
import { isSupabaseServerConfigured } from "@/lib/supabase";

import {
  type PortfolioNavigationSummary,
  projectToNavigation,
} from "./types";

export async function getPortfolioNavigation(): Promise<PortfolioNavigationSummary> {
  if (!isSupabaseServerConfigured()) {
    return {
      person: null,
      siteConfig: null,
      projects: [],
      highlights: [],
      achievements: [],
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

  const constantsData =
    constants.status === "fulfilled"
      ? constants.value
      : { person: null, siteConfig: null };

  return {
    ...constantsData,
    projects:
      projects.status === "fulfilled"
        ? projects.value.map(projectToNavigation)
        : [],
    highlights:
      highlights.status === "fulfilled" ? highlights.value : [],
    achievements:
      achievements.status === "fulfilled" ? achievements.value : [],
  };
}
