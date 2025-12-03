/**
 * Seed Education
 */

import { EDUCATION } from "../data/education";
import {
  supabase,
  getOrCreateOrganization,
  logResult,
} from "../../../scripts/utils";

async function seedEducation() {
  console.log("[SEED] Seeding education...");

  const educationToInsert = await Promise.all(
    EDUCATION.map(async (edu) => {
      // Get or create organization
      const organizationId = await getOrCreateOrganization(edu.organization);

      return {
        // Don't include id - let database generate UUID
        title: edu.title,
        description: edu.description || null,
        organization_id: organizationId,
        organization: edu.organization,
        icon: edu.icon || null,
        duration: edu.duration,
        public: edu.public ?? true,
        featured: edu.featured ?? false,
        priority: edu.priority ?? 0,
      };
    })
  );

  // Delete existing education to avoid duplicates
  await supabase.from("education").delete().neq("id", "");

  const { data, error } = await supabase
    .from("education")
    .insert(educationToInsert)
    .select();

  logResult("education", !error, educationToInsert.length, error);

  if (error) {
    console.error("Error details:", error);
    process.exit(1);
  }

  return data;
}

// Run if executed directly
if (require.main === module) {
  seedEducation()
    .then(() => {
      console.log("[OK] Education seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedEducation };
