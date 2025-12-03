/**
 * Media Press Data Fetching
 * Fetches media press posts from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { Post } from "@/types";
import type { Database } from "@/types/supabase";

type MediaPressRow = Database["public"]["Tables"]["media_press"]["Row"];

/**
 * Transform database row to Post type
 */
function transformMediaPress(row: MediaPressRow): Post {
  return {
    id: row.id,
    title: row.title,
    summary: row.summary ?? "",
    publisher: row.publisher ?? "",
    publisherLogo: row.publisher_logo ?? "",
    date: row.date ? new Date(row.date).toISOString().split("T")[0] : "",
    author: row.author ?? "",
    authorAvatar: row.author_avatar ?? "",
    authorRole: row.author_role ?? "",
    url: row.url ?? "",
    image: row.image ?? "",
    tags: row.tags ?? undefined,
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  };
}

/**
 * Fetch all media press posts from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of media press posts
 */
export async function fetchMediaPress(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<Post[]> {
  try {
    let query = supabase
      .from("media_press")
      .select("*")
      .order("priority", { ascending: false });

    // Apply filters
    if (options?.public !== undefined) {
      query = query.eq("public", options.public);
    }

    if (options?.featured !== undefined) {
      query = query.eq("featured", options.featured);
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching media press:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformMediaPress);
  } catch (error) {
    console.error("Error fetching media press:", error);
    return [];
  }
}

/**
 * Fetch all media press posts from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of media press posts
 */
export async function fetchMediaPressServer(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<Post[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("media_press")
      .select("*")
      .order("priority", { ascending: false });

    // Apply filters
    if (options?.public !== undefined) {
      query = query.eq("public", options.public);
    }

    if (options?.featured !== undefined) {
      query = query.eq("featured", options.featured);
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching media press (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformMediaPress);
  } catch (error) {
    console.error("Error fetching media press (server):", error);
    return [];
  }
}
