import { fetchProjectsServer } from "@/features/projects/lib/projects";
import type { Project } from "@/types";

import { loadPortfolioSnapshot } from "../content/portfolio-snapshot";
import { getContentMode } from "../config/content-mode";
import { isSupabaseServerConfigured } from "../supabase";

import { getCaseStudyProjects, projectSlug } from "./project-routes";

export async function getProjectsForRoutes(): Promise<Project[]> {
  const snapshot = await loadPortfolioSnapshot();
  const snapshotProjects = snapshot?.collections.projects as
    | Project[]
    | undefined;

  if (snapshotProjects) {
    return snapshotProjects.filter((project) => project.public);
  }

  const { supabaseEnabled } = getContentMode();
  if (supabaseEnabled && isSupabaseServerConfigured()) {
    return fetchProjectsServer({ public: true });
  }

  return getCaseStudyProjects().filter((project) => project.public);
}

export async function getProjectForRoute(slug: string) {
  const projects = await getProjectsForRoutes();
  return projects.find((project) => projectSlug(project.title) === slug);
}
