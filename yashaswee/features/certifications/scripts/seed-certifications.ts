/**
 * Seed Certifications
 */

import { CERTIFICATIONS } from "../data/certifications";
import {
  supabase,
  getOrCreateOrganization,
  logResult,
} from "../../../scripts/utils";

async function seedCertifications() {
  console.log("[SEED] Seeding certifications...");

  const certificationsToInsert = await Promise.all(
    CERTIFICATIONS.map(async (cert) => {
      // Get or create organization
      const organizationId = await getOrCreateOrganization(
        cert.organization,
        cert.logo || undefined
      );

      return {
        // Don't include id - let database generate UUID
        title: cert.title,
        description: cert.description || null,
        image: cert.image,
        organization_id: organizationId,
        organization: cert.organization,
        logo: cert.logo || null,
        verification_url: cert.verificationUrl,
        date_of_completion: cert.dateOfCompletion,
        public: cert.public ?? true,
        featured: cert.featured ?? false,
        priority: cert.priority ?? 0,
      };
    })
  );

  // Delete existing certifications to avoid duplicates
  await supabase.from("certifications").delete().neq("id", "");

  const { data, error } = await supabase
    .from("certifications")
    .insert(certificationsToInsert)
    .select();

  logResult("certifications", !error, certificationsToInsert.length, error);

  if (error) {
    console.error("Error details:", error);
    process.exit(1);
  }

  return data;
}

// Run if executed directly
if (require.main === module) {
  seedCertifications()
    .then(() => {
      console.log("[OK] Certifications seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedCertifications };
