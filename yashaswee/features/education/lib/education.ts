/**
 * Education Data Fetching
 * Fetches education from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { EducationItem } from "@/types";
import type { Database } from "@/types/supabase";

type EducationRow = Database["public"]["Tables"]["education"]["Row"];

/**
 * Transform database row to EducationItem type
 */
function transformEducation(row: EducationRow): EducationItem {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    organization: row.organization ?? "",
    icon: row.icon ?? "",
    duration: row.duration ?? "",
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  };
}

/**
 * Fetch all education from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of education items
 */
export async function fetchEducation(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<EducationItem[]> {
  try {
    let query = supabase
      .from("education")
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
      console.error("Error fetching education:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformEducation);
  } catch (error) {
    console.error("Error fetching education:", error);
    return [];
  }
}

/**
 * Fetch all education from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of education items
 */
export async function fetchEducationServer(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<EducationItem[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("education")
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
      console.error("Error fetching education (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformEducation);
  } catch (error) {
    console.error("Error fetching education (server):", error);
    return [];
  }
}
