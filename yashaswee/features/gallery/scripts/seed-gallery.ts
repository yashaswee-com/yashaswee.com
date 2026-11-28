/**
 * Seed Gallery
 */

import { supabase, getOrCreateCategory, logResult } from "@/scripts/utils";
import { createLogger } from "@/lib/logger";

import { GALLERY_ITEMS } from "../data/gallery";

const logger = createLogger({
  module: "features/gallery/scripts/seed-gallery",
});

async function seedGallery() {
  logger.info("[SEED] Seeding gallery...");

  const galleryToInsert = await Promise.all(
    GALLERY_ITEMS.map(async (item) => {
      // Get or create category
      const categoryId = item.category
        ? await getOrCreateCategory(item.category)
        : null;

      return {
        // Don't include id - let database generate UUID
        title: item.title,
        description: item.description || null,
        type: item.type || null,
        asset_url: item.assetUrl || null,
        thumbnail_url: item.thumbnailUrl || null,
        image: item.image || null,
        href: item.href || null,
        category_id: categoryId,
        category: item.category,
        public: item.public ?? true,
        featured: item.featured ?? false,
        priority: item.priority ?? 0,
      };
    })
  );

  // Delete existing gallery items to avoid duplicates
  await supabase.from("gallery").delete().neq("id", "");

  const { data, error } = await supabase
    .from("gallery")
    .insert(galleryToInsert)
    .select();

  logResult("gallery", !error, galleryToInsert.length, error);

  if (error) {
    logger.error({ err: error }, "Error details:");
    throw error;
  }

  return data;
}

export { seedGallery };
