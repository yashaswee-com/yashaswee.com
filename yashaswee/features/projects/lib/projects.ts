/**
 * Projects Data Fetching
 * Fetches projects from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type {
  Project,
  ProjectCollaborator,
  ProjectTechnology,
  ComponentItem,
  ProjectAccordion,
} from "@/types";
import type { Database } from "@/types/supabase";

type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];

/**
 * Transform database row to Project type
 */
async function transformProject(row: ProjectRow): Promise<Project> {
  // Fetch collaborators
  const { data: collaboratorsData } = await supabase
    .from("project_project_collaborators")
    .select("collaborator_id, project_collaborators(*)")
    .eq("project_id", row.id);

  const collaborators: ProjectCollaborator[] = [];
  if (collaboratorsData) {
    for (const item of collaboratorsData) {
      const collab = item.project_collaborators as any;
      if (collab) {
        collaborators.push({
          name: collab.name ?? "",
          avatar: collab.avatar ?? "",
          role: collab.role ?? "",
        });
      }
    }
  }

  // Fetch technologies
  const { data: technologiesData } = await supabase
    .from("project_project_technologies")
    .select("technology_id, project_technologies(*)")
    .eq("project_id", row.id);

  const technologies: ProjectTechnology[] = [];
  if (technologiesData) {
    for (const item of technologiesData) {
      const tech = item.project_technologies as any;
      if (tech) {
        technologies.push({
          name: tech.name ?? "",
          icon: tech.icon ?? "",
        });
      }
    }
  }

  // Fetch components
  const { data: componentsData } = await supabase
    .from("project_project_components")
    .select("component_id, project_components(*)")
    .eq("project_id", row.id);

  const components: ComponentItem[] = [];
  if (componentsData) {
    for (const item of componentsData) {
      const comp = item.project_components as any;
      if (comp) {
        components.push({
          name: comp.name ?? "",
          image: comp.image ?? "",
          title: comp.title ?? "",
          description: comp.description ?? "",
        });
      }
    }
  }

  // Fetch accordions
  const { data: accordionsData } = await supabase
    .from("project_project_accordions")
    .select("accordion_id, display_order, project_accordions(*)")
    .eq("project_id", row.id)
    .order("display_order", { ascending: true });

  const accordion: ProjectAccordion[] = [];
  if (accordionsData) {
    for (const item of accordionsData) {
      const acc = item.project_accordions as any;
      if (acc) {
        accordion.push({
          title: acc.title ?? "",
          content: acc.content ?? "",
        });
      }
    }
  }

  return {
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    tagline: row.tagline ?? "",
    image: row.image ?? "",
    icon: row.icon ?? "",
    type: row.type as "image" | "video" | undefined,
    assetUrl: row.asset_url ?? undefined,
    thumbnailUrl: row.thumbnail_url ?? undefined,
    video: row.video ?? undefined,
    url: row.url ?? undefined,
    link: row.link ?? undefined,
    year: row.year ?? "",
    status: row.status ?? undefined,
    progress: row.progress ?? undefined,
    collaborators,
    technologies: technologies.length > 0 ? technologies : undefined,
    components: components.length > 0 ? components : undefined,
    accordion: accordion.length > 0 ? accordion : undefined,
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  };
}

/**
 * Fetch all projects from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of projects
 */
export async function fetchProjects(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
  status?: "Live" | "Development";
}): Promise<Project[]> {
  try {
    let query = supabase
      .from("projects")
      .select("*")
      .order("priority", { ascending: false });

    // Apply filters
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

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching projects:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    // Transform each project (including fetching related data)
    const projects = await Promise.all(
      data.map((row) => transformProject(row))
    );

    return projects;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}

/**
 * Fetch all projects from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of projects
 */
export async function fetchProjectsServer(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<Project[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("projects")
      .select("*")
      .order("priority", { ascending: false });

    // Apply filters
    if (options?.public !== undefined) {
      query = query.eq("public", options.public);
    }

    if (options?.featured !== undefined) {
      query = query.eq("featured", options.featured);
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching projects (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    // Transform each project (including fetching related data)
    const projects = await Promise.all(
      data.map(async (row) => {
        // Fetch all related data using server client
        const [
          collaboratorsData,
          technologiesData,
          componentsData,
          accordionsData,
        ] = await Promise.all([
          serverClient
            .from("project_project_collaborators")
            .select("collaborator_id, project_collaborators(*)")
            .eq("project_id", row.id),
          serverClient
            .from("project_project_technologies")
            .select("technology_id, project_technologies(*)")
            .eq("project_id", row.id),
          serverClient
            .from("project_project_components")
            .select("component_id, project_components(*)")
            .eq("project_id", row.id),
          serverClient
            .from("project_project_accordions")
            .select("accordion_id, display_order, project_accordions(*)")
            .eq("project_id", row.id)
            .order("display_order", { ascending: true }),
        ]);

        const collaborators: ProjectCollaborator[] = [];
        if (collaboratorsData.data) {
          for (const item of collaboratorsData.data) {
            const collab = item.project_collaborators as any;
            if (collab) {
              collaborators.push({
                name: collab.name ?? "",
                avatar: collab.avatar ?? "",
                role: collab.role ?? "",
              });
            }
          }
        }

        const technologies: ProjectTechnology[] = [];
        if (technologiesData.data) {
          for (const item of technologiesData.data) {
            const tech = item.project_technologies as any;
            if (tech) {
              technologies.push({
                name: tech.name ?? "",
                icon: tech.icon ?? "",
              });
            }
          }
        }

        const components: ComponentItem[] = [];
        if (componentsData.data) {
          for (const item of componentsData.data) {
            const comp = item.project_components as any;
            if (comp) {
              components.push({
                name: comp.name ?? "",
                image: comp.image ?? "",
                title: comp.title ?? "",
                description: comp.description ?? "",
              });
            }
          }
        }

        const accordion: ProjectAccordion[] = [];
        if (accordionsData.data) {
          for (const item of accordionsData.data) {
            const acc = item.project_accordions as any;
            if (acc) {
              accordion.push({
                title: acc.title ?? "",
                content: acc.content ?? "",
              });
            }
          }
        }

        return {
          id: row.id,
          title: row.title,
          description: row.description ?? "",
          tagline: row.tagline ?? "",
          image: row.image ?? "",
          icon: row.icon ?? "",
          type: row.type as "image" | "video" | undefined,
          assetUrl: row.asset_url ?? undefined,
          thumbnailUrl: row.thumbnail_url ?? undefined,
          video: row.video ?? undefined,
          url: row.url ?? undefined,
          link: row.link ?? undefined,
          year: row.year ?? "",
          status: row.status ?? undefined,
          progress: row.progress ?? undefined,
          collaborators,
          technologies: technologies.length > 0 ? technologies : undefined,
          components: components.length > 0 ? components : undefined,
          accordion: accordion.length > 0 ? accordion : undefined,
          public: row.public ?? true,
          featured: row.featured ?? false,
          priority: row.priority ?? 0,
        };
      })
    );

    return projects;
  } catch (error) {
    console.error("Error fetching projects (server):", error);
    return [];
  }
}
