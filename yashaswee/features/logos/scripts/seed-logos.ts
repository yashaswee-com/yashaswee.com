/**
 * Seed Logos
 */

import { createLogger } from "@/lib/logger";

import { LOGOS } from "../data/logos";
import { supabase, logResult } from "../../../scripts/utils";

const logger = createLogger({ module: "features/logos/scripts/seed-logos" });

async function seedLogos() {
  logger.info("[SEED] Seeding logos...");

  const logosToInsert = LOGOS.map((logo) => ({
    // Don't include id - let database generate UUID
    description: logo.description || null,
    image: logo.image,
    class_name: logo.className || null,
  }));

  // Delete existing logos to avoid duplicates
  await supabase.from("logos").delete().neq("id", "");

  const { data, error } = await supabase
    .from("logos")
    .insert(logosToInsert)
    .select();

  logResult("logos", !error, logosToInsert.length, error);

  if (error) {
    logger.error({ err: error }, "Error details:");
    throw error;
  }

  return data;
}

export { seedLogos };
