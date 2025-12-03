/**
 * Projects Feature
 * Central export point for all projects-related functionality
 */

// Components
export { Projects } from "./components/projects";
export type { ProjectProps } from "./components/projects";

// Hooks
export {
  useProjectsQuery,
  useRefetchProjects,
  projectsQueryKeys,
} from "./hooks/use-projects-query";

// Store
export { useProjectsStore } from "./store/projects-store";

// Data fetching
export { fetchProjects, fetchProjectsServer } from "./lib/projects";

// Data
export { PROJECTS, FEATURED_PROJECTS } from "./data/project";
export type { Project } from "./data/project";
