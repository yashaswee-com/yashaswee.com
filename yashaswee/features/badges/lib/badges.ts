/**
 * Badges Data Fetching
 * Fetches badges from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { Badge } from "@/types";

/**
 * Transform database row to Badge type
 */
function transformBadge(row: any): Badge {
  return {
    id: row.id,
    title: row.title,
    description: row.description || "",
    image: row.image || "",
    platform: row.platform || "",
    issueDate: row.issue_date || "",
    className: row.class_name || undefined,
  };
}

/**
 * Fetch all badges from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of badges
 */
export async function fetchBadges(options?: {
  limit?: number;
}): Promise<Badge[]> {
  try {
    let query = supabase
      .from("badges")
      .select("*")
      .order("issue_date", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching badges:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformBadge);
  } catch (error) {
    console.error("Error fetching badges:", error);
    return [];
  }
}

/**
 * Fetch all badges from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of badges
 */
export async function fetchBadgesServer(options?: {
  limit?: number;
}): Promise<Badge[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("badges")
      .select("*")
      .order("issue_date", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching badges (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformBadge);
  } catch (error) {
    console.error("Error fetching badges (server):", error);
    return [];
  }
}

