/**
 * Seed All Data
 * This script seeds all data files in the correct order
 */

import { seedAchievements } from "../features/achievements/scripts/seed-achievements";
import { seedBadges } from "../features/badges/scripts/seed-badges";
import { seedGallery } from "../features/gallery/scripts/seed-gallery";

import { seedConstants } from "./seed-constants";
import { seedCategories } from "./seed-categories";
import { seedCertifications } from "./seed-certifications";
import { seedEducation } from "./seed-education";
import { seedFaq } from "./seed-faq";
import { seedHero } from "./seed-hero";
import { seedHighlights } from "./seed-highlights";
import { seedLogos } from "./seed-logos";
import { seedMediaPress } from "./seed-media-press";
import { seedPositions } from "./seed-positions";
import { seedProjects } from "./seed-projects";
import { seedStatistics } from "./seed-statistics";
import { seedTechnology } from "./seed-technology";
import { seedTestimonial } from "./seed-testimonial";
import { seedTimeline } from "./seed-timeline";
import { seedCta } from "./seed-cta";
import { seedFooter } from "./seed-footer";
import { seedAudio } from "./seed-audio";

async function seedAll() {
  console.log("[SEED] Starting full database seed...\n");

  try {
    // Seed in order (dependencies first)
    await seedConstants();
    await seedCategories();
    await seedAchievements();
    await seedBadges();
    await seedCertifications();
    await seedEducation();
    await seedFaq();
    await seedGallery();
    await seedHero();
    await seedHighlights();
    await seedLogos();
    await seedMediaPress();
    await seedPositions();
    await seedProjects();
    await seedStatistics();
    await seedTechnology();
    await seedTestimonial();
    await seedTimeline();
    await seedCta();
    await seedFooter();
    await seedAudio();

    console.log("\n[OK] All seeding completed successfully!");
  } catch (error) {
    console.error("\n[ERROR] Seeding failed:", error);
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
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedAll };
