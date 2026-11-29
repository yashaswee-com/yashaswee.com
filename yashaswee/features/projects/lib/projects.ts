import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { Project } from "@/types";
import type { Database } from "@/types/supabase";
import { ProjectStatus } from "@/lib/enums";

type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
type CollaboratorRow =
  Database["public"]["Tables"]["project_collaborators"]["Row"];
type TechnologyRow =
  Database["public"]["Tables"]["project_technologies"]["Row"];
type ComponentRow = Database["public"]["Tables"]["project_components"]["Row"];
type AccordionRow = Database["public"]["Tables"]["project_accordions"]["Row"];

type ProjectWithRelations = ProjectRow & {
  project_project_collaborators: Array<{
    collaborator_id: string;
    project_collaborators: CollaboratorRow | null;
  }>;
  project_project_technologies: Array<{
    technology_id: string;
    project_technologies: TechnologyRow | null;
  }>;
  project_project_components: Array<{
    component_id: string;
    project_components: ComponentRow | null;
  }>;
  project_project_accordions: Array<{
    accordion_id: string;
    display_order: number;
    project_accordions: AccordionRow | null;
  }>;
};

interface ProjectFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  status?: ProjectStatus;
}

const projectSelect = `
  *,
  project_project_collaborators (
    collaborator_id,
    project_collaborators (*)
  ),
  project_project_technologies (
    technology_id,
    project_technologies (*)
  ),
  project_project_components (
    component_id,
    project_components (*)
  ),
  project_project_accordions (
    accordion_id,
    display_order,
    project_accordions (*)
  )
`;

const repository = createSupabaseCollectionRepository<
  ProjectWithRelations,
  Project,
  ProjectFilters
>({
  resource: "projects",
  query: (client, options) => {
    let query = client
      .from("projects")
      .select(projectSelect)
      .order("priority", { ascending: false });

    if (options?.public !== undefined) {
      query = query.eq("public", options.public);
    }
    if (options?.featured !== undefined) {
      query = query.eq("featured", options.featured);
    }
    if (options?.limit) {
      query = query.limit(options.limit);
    }
    if (options?.status !== undefined) {
      query = query.eq("status", options.status);
    }

    return query.returns<ProjectWithRelations[]>();
  },
  map: (row) => {
    const collaborators = row.project_project_collaborators.flatMap(
      ({ project_collaborators: collaborator }) =>
        collaborator
          ? [
              {
                name: collaborator.name,
                avatar: collaborator.avatar ?? "",
                role: collaborator.role,
              },
            ]
          : []
    );
    const technologies = row.project_project_technologies.flatMap(
      ({ project_technologies: technology }) =>
        technology ? [{ name: technology.name, icon: technology.icon }] : []
    );
    const components = row.project_project_components.flatMap(
      ({ project_components: component }) =>
        component
          ? [
              {
                name: component.name,
                image: component.image,
                title: component.title,
                description: component.description,
              },
            ]
          : []
    );
    const accordion = row.project_project_accordions
      .toSorted((a, b) => a.display_order - b.display_order)
      .flatMap(({ project_accordions: section }) =>
        section ? [{ title: section.title, content: section.content }] : []
      );

    return {
      id: row.id,
      title: row.title,
      description: row.description,
      tagline: row.tagline ?? "",
      image: row.image,
      icon: row.icon ?? "",
      type: row.type ?? undefined,
      assetUrl: row.asset_url ?? undefined,
      thumbnailUrl: row.thumbnail_url ?? undefined,
      video: row.video ?? undefined,
      url: row.url ?? undefined,
      link: row.link ?? undefined,
      year: row.year,
      status: row.status ?? undefined,
      userCount: row.user_count ?? undefined,
      progress: row.progress ?? undefined,
      collaborators,
      technologies: technologies.length ? technologies : undefined,
      components: components.length ? components : undefined,
      accordion: accordion.length ? accordion : undefined,
      public: row.public ?? true,
      featured: row.featured ?? false,
      priority: row.priority ?? 0,
      updatedAt: row.updated_at,
    };
  },
});

export const fetchProjects = repository.browser;
export const fetchProjectsServer = repository.server;
