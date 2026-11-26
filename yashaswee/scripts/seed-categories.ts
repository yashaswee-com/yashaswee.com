/**
 * Seed Categories
 * This extracts unique categories from achievements, gallery, and hero items
 */

import { ACHIEVEMENTS } from "../features/achievements/data/achievements";
import { GALLERY_ITEMS } from "../features/gallery/data/gallery";
import { HERO_ITEMS } from "../features/hero/data/hero";

import { supabase, logResult } from "./utils";

async function seedCategories() {
  console.log("[SEED] Seeding categories...");

  // Extract unique categories
  const categorySet = new Set<string>();

  ACHIEVEMENTS.forEach((item) => {
    if (item.category) categorySet.add(item.category);
  });

  GALLERY_ITEMS.forEach((item) => {
    if (item.category) categorySet.add(item.category);
  });

  HERO_ITEMS.forEach((item) => {
    if (item.category) categorySet.add(item.category);
  });

  const categoriesToInsert = Array.from(categorySet).map((name) => ({
    name,
    description: null,
  }));

  if (categoriesToInsert.length === 0) {
    console.log("[WARN] No categories found to seed");
    return [];
  }

  // Use upsert to avoid duplicates
  const { data, error } = await supabase
    .from("categories")
    .upsert(categoriesToInsert, {
      onConflict: "name",
      ignoreDuplicates: false,
    })
    .select();

  logResult("categories", !error, categoriesToInsert.length, error);

  if (error) {
    console.error("Error details:", error);
    process.exit(1);
  }

  return data;
}

// Run if executed directly
if (require.main === module) {
  seedCategories()
    .then(() => {
      console.log("[OK] Categories seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedCategories };
