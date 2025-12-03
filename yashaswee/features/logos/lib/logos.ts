/**
 * Logos Data Fetching
 * Fetches logos from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { Logo } from "@/types";
import type { Database } from "@/types/supabase";

type LogoRow = Database["public"]["Tables"]["logos"]["Row"];

/**
 * Transform database row to Logo type
 */
function transformLogo(row: LogoRow): Logo {
  return {
    id: row.id,
    description: row.description ?? "",
    image: row.image ?? "",
    className: row.class_name ?? undefined,
  };
}

/**
 * Fetch all logos from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of logos
 */
export async function fetchLogos(options?: {
  limit?: number;
}): Promise<Logo[]> {
  try {
    let query = supabase
      .from("logos")
      .select("*")
      .order("created_at", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching logos:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformLogo);
  } catch (error) {
    console.error("Error fetching logos:", error);
    return [];
  }
}

/**
 * Fetch all logos from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of logos
 */
export async function fetchLogosServer(options?: {
  limit?: number;
}): Promise<Logo[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("logos")
      .select("*")
      .order("created_at", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching logos (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformLogo);
  } catch (error) {
    console.error("Error fetching logos (server):", error);
    return [];
  }
}
