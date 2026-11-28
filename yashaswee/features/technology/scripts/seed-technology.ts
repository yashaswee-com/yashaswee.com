/**
 * Seed Technologies
 */

import { createLogger } from "@/lib/logger";

import { TECHNOLOGIES } from "../data/technology";
import { supabase, logResult } from "../../../scripts/utils";

const logger = createLogger({
  module: "features/technology/scripts/seed-technology",
});

async function seedTechnology() {
  logger.info("[SEED] Seeding technologies...");

  const technologiesToInsert = TECHNOLOGIES.map((tech) => ({
    // Don't include id - let database generate UUID
    icon: tech.icon,
    label: tech.label,
    description: tech.description,
    href: tech.href,
    public: tech.public ?? true,
    featured: tech.featured ?? false,
    priority: tech.priority ?? 0,
  }));

  // Delete existing technologies to avoid duplicates
  await supabase.from("technologies").delete().neq("id", "");

  const { data, error } = await supabase
    .from("technologies")
    .insert(technologiesToInsert)
    .select();

  logResult("technologies", !error, technologiesToInsert.length, error);

  if (error) {
    logger.error({ err: error }, "Error details:");
    throw error;
  }

  return data;
}

export { seedTechnology };
