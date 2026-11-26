/**
 * Seed All Data
 * This script seeds all data files in the correct order
 */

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
