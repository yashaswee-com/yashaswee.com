/**
 * Seed Achievements
 */

import { supabase, getOrCreateCategory, logResult } from "@/scripts/utils";

import { ACHIEVEMENTS } from "../data/achievements";

async function seedAchievements() {
  console.log("[SEED] Seeding achievements...");

  const achievementsToInsert = await Promise.all(
    ACHIEVEMENTS.map(async (achievement) => {
      // Get or create category
      const categoryId = achievement.category
        ? await getOrCreateCategory(achievement.category)
        : null;

      return {
        // Don't include id - let database generate UUID
        title: achievement.title,
        description: achievement.description,
        type: achievement.type || null,
        asset_url: achievement.assetUrl || null,
        thumbnail_url: achievement.thumbnailUrl || null,
        url: achievement.url,
        image: achievement.image || null,
        number: achievement.number || null,
        date: achievement.date || null,
        status: achievement.status || null,
        category_id: categoryId,
        category: achievement.category || null,
        rank: achievement.rank || null,
        cash_prize: achievement.cashPrize || 0,
        currency: achievement.currency || "INR",
        icon: achievement.icon || null,
        public: achievement.public ?? true,
        featured: achievement.featured ?? false,
        priority: achievement.priority ?? 0,
      };
    })
  );

  // Delete existing achievements to avoid duplicates
  await supabase.from("achievements").delete().neq("id", "");

  const { data, error } = await supabase
    .from("achievements")
    .insert(achievementsToInsert)
    .select();

  logResult("achievements", !error, achievementsToInsert.length, error);

  if (error) {
    console.error("Error details:", error);
    throw error;
  }

  return data;
}

export { seedAchievements };
