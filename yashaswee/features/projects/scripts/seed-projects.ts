/**
 * Seed Projects
 */

import { createLogger } from "@/lib/logger";

import { PROJECTS } from "../data/project";
import { supabase, logResult } from "../../../scripts/utils";

const logger = createLogger({
  module: "features/projects/scripts/seed-projects",
});

async function seedProjects() {
  logger.info("[SEED] Seeding projects...");

  // Delete existing project relationships and projects
  const cleanupOperations = [
    supabase.from("project_project_accordions").delete().neq("project_id", ""),
    supabase.from("project_project_components").delete().neq("project_id", ""),
    supabase
      .from("project_project_technologies")
      .delete()
      .neq("project_id", ""),
    supabase
      .from("project_project_collaborators")
      .delete()
      .neq("project_id", ""),
  ];
  for (const operation of cleanupOperations) {
    const { error } = await operation;
    if (error) throw error;
  }
  const { error: projectCleanupError } = await supabase
    .from("projects")
    .delete()
    .neq("id", "");
  if (projectCleanupError) throw projectCleanupError;

  // First, insert projects (without IDs - let DB generate UUIDs)
  const projectsToInsert = PROJECTS.map((project) => ({
    title: project.title,
    description: project.description,
    tagline: project.tagline || null,
    image: project.image,
    icon: project.icon || null,
    type: project.type || null,
    asset_url: project.assetUrl || null,
    thumbnail_url: project.thumbnailUrl || null,
    video: project.video || null,
    url: project.url || null,
    link: project.link || null,
    year: project.year,
    status: project.status || null,
    user_count: project.userCount || null,
    progress: project.progress || null,
    public: project.public ?? true,
    featured: project.featured ?? false,
    priority: project.priority ?? 0,
  }));

  const { data: projectsData, error: projectsError } = await supabase
    .from("projects")
    .insert(projectsToInsert)
    .select();

  // Create a map from original index to generated UUID
  const projectIdMap = new Map<number, string>();
  if (projectsData) {
    PROJECTS.forEach((_, index) => {
      if (projectsData[index]) {
        projectIdMap.set(index, projectsData[index].id);
      }
    });
  }

  if (projectsError) {
    logResult("projects", false, 0, projectsError);
    throw projectsError;
  }

  logResult("projects", true, projectsToInsert.length);

  // Handle collaborators
  const collaboratorMap = new Map<string, string>(); // name+role -> id

  for (const project of PROJECTS) {
    for (const collaborator of project.collaborators || []) {
      const key = `${collaborator.name}-${collaborator.role}`;
      if (!collaboratorMap.has(key)) {
        // Check if exists
        const { data: existing } = await supabase
          .from("project_collaborators")
          .select("id")
          .eq("name", collaborator.name)
          .eq("role", collaborator.role)
          .single();

        if (existing) {
          collaboratorMap.set(key, existing.id);
        } else {
          // Create new
          const { data: newCollab, error } = await supabase
            .from("project_collaborators")
            .insert({
              name: collaborator.name,
              avatar: collaborator.avatar || null,
              role: collaborator.role,
            })
            .select("id")
            .single();

          if (error) {
            logger.error(
              { err: error },
              `Error creating collaborator ${collaborator.name}:`
            );
            continue;
          }

          if (newCollab) {
            collaboratorMap.set(key, newCollab.id);
          }
        }
      }
    }
  }

  // Handle technologies
  const technologyMap = new Map<string, string>(); // name+icon -> id

  for (const project of PROJECTS) {
    for (const tech of project.technologies || []) {
      const key = `${tech.name}-${tech.icon}`;
      if (!technologyMap.has(key)) {
        // Check if exists
        const { data: existing } = await supabase
          .from("project_technologies")
          .select("id")
          .eq("name", tech.name)
          .eq("icon", tech.icon)
          .single();

        if (existing) {
          technologyMap.set(key, existing.id);
        } else {
          // Create new
          const { data: newTech, error } = await supabase
            .from("project_technologies")
            .insert({
              name: tech.name,
              icon: tech.icon,
            })
            .select("id")
            .single();

          if (error) {
            logger.error(
              { err: error },
              `Error creating technology ${tech.name}:`
            );
            continue;
          }

          if (newTech) {
            technologyMap.set(key, newTech.id);
          }
        }
      }
    }
  }

  // Handle components
  const componentMap = new Map<string, string>(); // name -> id

  for (const project of PROJECTS) {
    for (const component of project.components || []) {
      if (!componentMap.has(component.name)) {
        // Check if exists
        const { data: existing } = await supabase
          .from("project_components")
          .select("id")
          .eq("name", component.name)
          .single();

        if (existing) {
          componentMap.set(component.name, existing.id);
        } else {
          // Create new
          const { data: newComponent, error } = await supabase
            .from("project_components")
            .insert({
              name: component.name,
              image: component.image,
              title: component.title,
              description: component.description,
            })
            .select("id")
            .single();

          if (error) {
            logger.error(
              { err: error },
              `Error creating component ${component.name}:`
            );
            continue;
          }

          if (newComponent) {
            componentMap.set(component.name, newComponent.id);
          }
        }
      }
    }
  }

  // Handle accordions
  const accordionMap = new Map<string, string>(); // title+content -> id

  for (const project of PROJECTS) {
    for (const accordion of project.accordion || []) {
      const key = `${accordion.title}-${accordion.content.substring(0, 50)}`;
      if (!accordionMap.has(key)) {
        // Create new accordion
        const { data: newAccordion, error } = await supabase
          .from("project_accordions")
          .insert({
            title: accordion.title,
            content: accordion.content,
          })
          .select("id")
          .single();

        if (error) {
          logger.error(
            { err: error },
            `Error creating accordion ${accordion.title}:`
          );
          continue;
        }

        if (newAccordion) {
          accordionMap.set(key, newAccordion.id);
        }
      }
    }
  }

  // Create relationships
  for (let projectIndex = 0; projectIndex < PROJECTS.length; projectIndex++) {
    const project = PROJECTS[projectIndex];
    const projectUuid = projectIdMap.get(projectIndex);
    if (!projectUuid) continue;

    // Project-Collaborators
    for (const collaborator of project.collaborators || []) {
      const key = `${collaborator.name}-${collaborator.role}`;
      const collaboratorId = collaboratorMap.get(key);
      if (collaboratorId) {
        const { error } = await supabase
          .from("project_project_collaborators")
          .insert({
            project_id: projectUuid,
            collaborator_id: collaboratorId,
          });
        if (error) throw error;
      }
    }

    // Project-Technologies
    for (const tech of project.technologies || []) {
      const key = `${tech.name}-${tech.icon}`;
      const techId = technologyMap.get(key);
      if (techId) {
        const { error } = await supabase
          .from("project_project_technologies")
          .insert({
            project_id: projectUuid,
            technology_id: techId,
          });
        if (error) throw error;
      }
    }

    // Project-Components
    for (const component of project.components || []) {
      const componentId = componentMap.get(component.name);
      if (componentId) {
        const { error } = await supabase
          .from("project_project_components")
          .insert({
            project_id: projectUuid,
            component_id: componentId,
          });
        if (error) throw error;
      }
    }

    // Project-Accordions
    let accordionOrder = 0;
    for (const accordion of project.accordion || []) {
      const key = `${accordion.title}-${accordion.content.substring(0, 50)}`;
      const accordionId = accordionMap.get(key);
      if (accordionId) {
        const { error } = await supabase
          .from("project_project_accordions")
          .insert({
            project_id: projectUuid,
            accordion_id: accordionId,
            display_order: accordionOrder++,
          });
        if (error) throw error;
      }
    }
  }

  logger.info(`[OK] Created ${collaboratorMap.size} collaborators`);
  logger.info(`[OK] Created ${technologyMap.size} technologies`);
  logger.info(`[OK] Created ${componentMap.size} components`);
  logger.info(`[OK] Created ${accordionMap.size} accordions`);
  logger.info("[OK] Project relationships created");

  return projectsData;
}

export { seedProjects };
