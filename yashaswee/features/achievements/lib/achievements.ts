/**
 * Achievements Data Fetching
 * Fetches achievements from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { Achievement } from "@/types";
import type { Database } from "@/types/supabase";

type AchievementRow = Database["public"]["Tables"]["achievements"]["Row"];

/**
 * Transform database row to Achievement type
 */
function transformAchievement(row: AchievementRow): Achievement {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    type: row.type ?? undefined,
    assetUrl: row.asset_url ?? undefined,
    thumbnailUrl: row.thumbnail_url ?? undefined,
    image: row.image ?? undefined,
    url: row.url ?? "",
    number: row.number ?? "",
    date: row.date ?? "",
    status: row.status ?? "",
    category: row.category ?? "",
    rank: row.rank ?? 0,
    cashPrize: row.cash_prize ?? 0,
    currency: row.currency ?? "INR",
    icon: row.icon ?? "",
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  };
}

/**
 * Fetch all achievements from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of achievements
 */
export async function fetchAchievements(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<Achievement[]> {
  try {
    let query = supabase
      .from("achievements")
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
      console.error("Error fetching achievements:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformAchievement);
  } catch (error) {
    console.error("Error fetching achievements:", error);
    return [];
  }
}

/**
 * Fetch all achievements from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of achievements
 */
export async function fetchAchievementsServer(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<Achievement[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("achievements")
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
      console.error("Error fetching achievements (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformAchievement);
  } catch (error) {
    console.error("Error fetching achievements (server):", error);
    return [];
  }
}
