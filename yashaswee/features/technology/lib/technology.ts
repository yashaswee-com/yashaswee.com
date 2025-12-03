/**
 * Technology Data Fetching
 * Fetches technologies from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { TechnologyItem } from "@/types";
import type { Database } from "@/types/supabase";

type TechnologyRow = Database["public"]["Tables"]["technologies"]["Row"];

/**
 * Transform database row to TechnologyItem type
 */
function transformTechnology(row: TechnologyRow): TechnologyItem {
  return {
    id: row.id,
    icon: row.icon ?? "",
    label: row.label ?? "",
    description: row.description ?? "",
    href: row.href ?? "",
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  };
}

/**
 * Fetch all technologies from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of technologies
 */
export async function fetchTechnologies(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<TechnologyItem[]> {
  try {
    let query = supabase
      .from("technologies")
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
      console.error("Error fetching technologies:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformTechnology);
  } catch (error) {
    console.error("Error fetching technologies:", error);
    return [];
  }
}

/**
 * Fetch all technologies from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of technologies
 */
export async function fetchTechnologiesServer(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<TechnologyItem[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("technologies")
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
      console.error("Error fetching technologies (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformTechnology);
  } catch (error) {
    console.error("Error fetching technologies (server):", error);
    return [];
  }
}
