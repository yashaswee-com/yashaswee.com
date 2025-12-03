/**
 * Statistics Data Fetching
 * Fetches statistics from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { Stat } from "@/types";
import type { Database } from "@/types/supabase";

type StatisticsRow = Database["public"]["Tables"]["statistics"]["Row"];

/**
 * Transform database row to Stat type
 */
function transformStat(row: StatisticsRow): Stat {
  return {
    id: row.id,
    value: Number(row.value) ?? 0,
    prefix: row.prefix ?? undefined,
    unit: row.unit ?? "",
    label: row.label ?? "",
  };
}

/**
 * Fetch all statistics from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of statistics
 */
export async function fetchStatistics(options?: {
  limit?: number;
}): Promise<Stat[]> {
  try {
    let query = supabase
      .from("statistics")
      .select("*")
      .order("created_at", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching statistics:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformStat);
  } catch (error) {
    console.error("Error fetching statistics:", error);
    return [];
  }
}

/**
 * Fetch all statistics from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of statistics
 */
export async function fetchStatisticsServer(options?: {
  limit?: number;
}): Promise<Stat[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("statistics")
      .select("*")
      .order("created_at", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching statistics (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformStat);
  } catch (error) {
    console.error("Error fetching statistics (server):", error);
    return [];
  }
}
