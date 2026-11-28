/**
 * Seed All Data
 * This script seeds all data files in the correct order
 */

import { createLogger } from "@/lib/logger";

import { seedAchievements } from "../features/achievements/scripts/seed-achievements";
import { seedAudio } from "../features/audio/scripts/seed-audio";
import { seedBadges } from "../features/badges/scripts/seed-badges";
import { seedCertifications } from "../features/certifications/scripts/seed-certifications";
import { seedConstants } from "../features/constants/scripts/seed-constants";
import { seedCta } from "../features/cta/scripts/seed-cta";
import { seedEducation } from "../features/education/scripts/seed-education";
import { seedFaq } from "../features/faqs/scripts/seed-faq";
import { seedFooter } from "../features/footer/scripts/seed-footer";
import { seedGallery } from "../features/gallery/scripts/seed-gallery";
import { seedHero } from "../features/hero/scripts/seed-hero";
import { seedHighlights } from "../features/highlights/scripts/seed-highlights";
import { seedLogos } from "../features/logos/scripts/seed-logos";
import { seedMediaPress } from "../features/media-press/scripts/seed-media-press";
import { seedPositions } from "../features/position-of-responsibility/scripts/seed-positions";
import { seedProjects } from "../features/projects/scripts/seed-projects";
import { seedStatistics } from "../features/statistics/scripts/seed-statistics";
import { seedTechnology } from "../features/technology/scripts/seed-technology";
import { seedTestimonial } from "../features/testimonial/scripts/seed-testimonial";
import { seedTimeline } from "../features/timeline/scripts/seed-timeline";

import { seedCategories } from "./seed-categories";
import { runSeedCommands, type SeedCommand } from "./seed-runner";

const logger = createLogger({ module: "scripts/seed-all" });

const SEED_COMMANDS: SeedCommand[] = [
  { name: "constants", execute: seedConstants },
  {
    name: "categories",
    execute: seedCategories,
    dependsOn: ["constants"],
  },
  {
    name: "achievements",
    execute: seedAchievements,
    dependsOn: ["categories"],
  },
  { name: "badges", execute: seedBadges, dependsOn: ["constants"] },
  {
    name: "certifications",
    execute: seedCertifications,
    dependsOn: ["constants"],
  },
  { name: "education", execute: seedEducation, dependsOn: ["constants"] },
  { name: "faq", execute: seedFaq, dependsOn: ["constants"] },
  { name: "gallery", execute: seedGallery, dependsOn: ["categories"] },
  { name: "hero", execute: seedHero, dependsOn: ["categories"] },
  { name: "highlights", execute: seedHighlights, dependsOn: ["constants"] },
  { name: "logos", execute: seedLogos, dependsOn: ["constants"] },
  {
    name: "media-press",
    execute: seedMediaPress,
    dependsOn: ["constants"],
  },
  { name: "positions", execute: seedPositions, dependsOn: ["constants"] },
  { name: "projects", execute: seedProjects, dependsOn: ["categories"] },
  { name: "statistics", execute: seedStatistics },
  { name: "technology", execute: seedTechnology },
  { name: "testimonials", execute: seedTestimonial },
  { name: "timeline", execute: seedTimeline },
  { name: "cta", execute: seedCta },
  { name: "footer", execute: seedFooter },
  { name: "audio", execute: seedAudio },
];

async function seedAll() {
  logger.info("[SEED] Starting full database seed...\n");

  try {
    await runSeedCommands(SEED_COMMANDS);

    logger.info("\n[OK] All seeding completed successfully!");
  } catch (error) {
    logger.error({ err: error }, "\n[ERROR] Seeding failed:");
    process.exit(1);
  }
}

// Run if executed directly
if (require.main === module) {
  seedAll()
    .then(() => {
      process.exit(0);
    })
    .catch((error) => {
      logger.error({ err: error }, "[ERROR] Fatal error:");
      process.exit(1);
    });
}

export { seedAll };
