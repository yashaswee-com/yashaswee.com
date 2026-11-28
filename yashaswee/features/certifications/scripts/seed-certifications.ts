/**
 * Seed Certifications
 */

import { createLogger } from "@/lib/logger";

import { CERTIFICATIONS } from "../data/certifications";
import {
  supabase,
  getOrCreateOrganization,
  logResult,
} from "../../../scripts/utils";

const logger = createLogger({
  module: "features/certifications/scripts/seed-certifications",
});

async function seedCertifications() {
  logger.info("[SEED] Seeding certifications...");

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
    logger.error({ err: error }, "Error details:");
    throw error;
  }

  return data;
}

export { seedCertifications };
