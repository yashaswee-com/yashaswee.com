import { FEATURED_PROJECTS, PROJECTS } from "@/features/projects/data/project";
import type { Project } from "@/types";

export function projectSlug(title: string) {
  return title
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/(^-|-$)/g, "");
}

export function getCaseStudyProjects(): Project[] {
  const projects = new Map<string, Project>();

  for (const project of [...PROJECTS, ...FEATURED_PROJECTS]) {
    projects.set(projectSlug(project.title), project);
  }

  return [...projects.values()].sort((a, b) => a.priority - b.priority);
}

export function getCaseStudyProject(slug: string) {
  return getCaseStudyProjects().find(
    (project) => projectSlug(project.title) === slug
  );
}
