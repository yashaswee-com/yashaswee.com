/**
 * Seed Badges
 */

import { supabase, logResult } from "@/scripts/utils";

import { BADGES } from "../data/badges";

async function seedBadges() {
  console.log("[SEED] Seeding badges...");

  const badgesToInsert = BADGES.map((badge) => ({
    // Don't include id - let database generate UUID
    title: badge.title,
    description: badge.description || null,
    image: badge.image,
    platform: badge.platform,
    issue_date: badge.issueDate,
    class_name: badge.className || null,
  }));

  // Delete existing badges to avoid duplicates
  await supabase.from("badges").delete().neq("id", "");

  const { data, error } = await supabase
    .from("badges")
    .insert(badgesToInsert)
    .select();

  logResult("badges", !error, badgesToInsert.length, error);

  if (error) {
    console.error("Error details:", error);
    throw error;
  }

  return data;
}

export { seedBadges };
