/**
 * Seed Achievements
 */

import { ACHIEVEMENTS } from "../data/achievements";
import { supabase, getOrCreateCategory, logResult } from "@/scripts/utils";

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
    process.exit(1);
  }

  return data;
}

// Run if executed directly
if (require.main === module) {
  seedAchievements()
    .then(() => {
      console.log("[OK] Achievements seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedAchievements };

