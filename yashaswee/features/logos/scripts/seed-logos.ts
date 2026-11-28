/**
 * Seed Logos
 */

import { LOGOS } from "../data/logos";
import { supabase, logResult } from "../../../scripts/utils";

async function seedLogos() {
  console.log("[SEED] Seeding logos...");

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
    console.error("Error details:", error);
    throw error;
  }

  return data;
}

export { seedLogos };
