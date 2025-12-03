/**
 * Seed Media/Press Posts
 */

import { MEDIA_PRESS } from "../data/media-press";
import { supabase, logResult } from "../../../scripts/utils";

async function seedMediaPress() {
  console.log("[SEED] Seeding media/press...");

  const postsToInsert = MEDIA_PRESS.map((post) => ({
    // Don't include id - let database generate UUID
    title: post.title,
    summary: post.summary,
    publisher: post.publisher,
    publisher_logo: post.publisherLogo || null,
    date: post.date,
    author: post.author,
    author_avatar: post.authorAvatar || null,
    author_role: post.authorRole || null,
    url: post.url,
    image: post.image,
    tags: post.tags || null,
    public: post.public ?? true,
    featured: post.featured ?? false,
    priority: post.priority ?? 0,
  }));

  // Delete existing media/press posts to avoid duplicates
  await supabase.from("media_press").delete().neq("id", "");

  const { data, error } = await supabase
    .from("media_press")
    .insert(postsToInsert)
    .select();

  logResult("media_press", !error, postsToInsert.length, error);

  if (error) {
    console.error("Error details:", error);
    process.exit(1);
  }

  return data;
}

// Run if executed directly
if (require.main === module) {
  seedMediaPress()
    .then(() => {
      console.log("[OK] Media/Press seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedMediaPress };
