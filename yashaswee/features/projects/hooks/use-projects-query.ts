import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { Project } from "@/types";
import { ProjectStatus } from "@/lib/enums";

import { fetchProjects } from "../lib/projects";

interface ProjectFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  status?: ProjectStatus;
}

const query = createCollectionQuery<Project, ProjectFilters>({
  resource: "projects",
  fetcher: fetchProjects,
});

export const projectsQueryKeys = query.queryKeys;
export const useProjectsQuery = query.useCollectionQuery;
export const useRefetchProjects = query.useRefetchCollection;
