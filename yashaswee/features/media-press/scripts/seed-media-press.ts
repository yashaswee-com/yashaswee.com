/**
 * Seed Media/Press Posts
 */

import { createLogger } from "@/lib/logger";

import { MEDIA_PRESS } from "../data/media-press";
import { supabase, logResult } from "../../../scripts/utils";

const logger = createLogger({
  module: "features/media-press/scripts/seed-media-press",
});

async function seedMediaPress() {
  logger.info("[SEED] Seeding media/press...");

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
    logger.error({ err: error }, "Error details:");
    throw error;
  }

  return data;
}

export { seedMediaPress };
