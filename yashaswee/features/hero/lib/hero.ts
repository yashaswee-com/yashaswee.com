/**
 * Hero Data Fetching
 * Fetches hero items from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { HeroItem } from "@/types";
import type { Database } from "@/types/supabase";

type HeroRow = Database["public"]["Tables"]["hero"]["Row"];

/**
 * Transform database row to HeroItem type
 */
function transformHero(row: HeroRow): HeroItem {
  return {
    id: String(row.id),
    title: String(row.title ?? ""),
    description: row.description ? String(row.description) : undefined,
    type: (row.type as "image" | "video") ?? "image",
    assetUrl: String(row.asset_url ?? ""),
    thumbnailUrl: row.thumbnail_url ? String(row.thumbnail_url) : undefined,
    href: row.href ? String(row.href) : undefined,
    category: String(row.category ?? ""),
    public: Boolean(row.public ?? true),
    featured: Boolean(row.featured ?? false),
    priority: Number(row.priority ?? 0),
  };
}

/**
 * Fetch all hero items from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of hero items
 */
export async function fetchHero(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<HeroItem[]> {
  try {
    let query = supabase
      .from("hero")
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
      console.error("Error fetching hero items:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformHero);
  } catch (error) {
    console.error("Error fetching hero items:", error);
    return [];
  }
}

/**
 * Fetch all hero items from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of hero items
 */
export async function fetchHeroServer(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<HeroItem[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("hero")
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
      console.error("Error fetching hero items (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformHero);
  } catch (error) {
    console.error("Error fetching hero items (server):", error);
    return [];
  }
}
