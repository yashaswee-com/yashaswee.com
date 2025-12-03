/**
 * Seed Technologies
 */

import { TECHNOLOGIES } from "../data/technology";
import { supabase, logResult } from "../../../scripts/utils";

async function seedTechnology() {
  console.log("[SEED] Seeding technologies...");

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
    console.error("Error details:", error);
    process.exit(1);
  }

  return data;
}

// Run if executed directly
if (require.main === module) {
  seedTechnology()
    .then(() => {
      console.log("[OK] Technologies seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedTechnology };
