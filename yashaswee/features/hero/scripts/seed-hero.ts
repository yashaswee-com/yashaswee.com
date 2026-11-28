/**
 * Seed Hero Items
 */

import { createLogger } from "@/lib/logger";

import { HERO_ITEMS } from "../data/hero";
import {
  supabase,
  getOrCreateCategory,
  logResult,
} from "../../../scripts/utils";

const logger = createLogger({ module: "features/hero/scripts/seed-hero" });

async function seedHero() {
  logger.info("[SEED] Seeding hero items...");

  const heroToInsert = await Promise.all(
    HERO_ITEMS.map(async (item) => {
      // Get or create category
      const categoryId = item.category
        ? await getOrCreateCategory(item.category)
        : null;

      return {
        // Don't include id - let database generate UUID
        title: item.title,
        description: item.description || null,
        type: item.type,
        asset_url: item.assetUrl,
        thumbnail_url: item.thumbnailUrl,
        href: item.href || null,
        category_id: categoryId,
        category: item.category,
        public: item.public ?? true,
        featured: item.featured ?? false,
        priority: item.priority ?? 0,
      };
    })
  );

  // Delete existing hero items to avoid duplicates
  await supabase.from("hero").delete().neq("id", "");

  const { data, error } = await supabase
    .from("hero")
    .insert(heroToInsert)
    .select();

  logResult("hero", !error, heroToInsert.length, error);

  if (error) {
    logger.error({ err: error }, "Error details:");
    throw error;
  }

  return data;
}

export { seedHero };
