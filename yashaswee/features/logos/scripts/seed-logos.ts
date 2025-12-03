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
    process.exit(1);
  }

  return data;
}

// Run if executed directly
if (require.main === module) {
  seedLogos()
    .then(() => {
      console.log("[OK] Logos seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedLogos };
