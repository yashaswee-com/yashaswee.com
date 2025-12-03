/**
 * Highlights Data Fetching
 * Fetches highlights from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { Highlight, Related } from "@/types";
import type { Database } from "@/types/supabase";

type HighlightRow = Database["public"]["Tables"]["highlights"]["Row"];

/**
 * Transform database row to Highlight type
 */
async function transformHighlight(row: HighlightRow): Promise<Highlight> {
  // Fetch related people for this highlight
  const { data: relatedData } = await supabase
    .from("highlight_related")
    .select("related_person_id, related_people(*)")
    .eq("highlight_id", row.id);

  const related: Related[] = [];
  if (relatedData) {
    for (const item of relatedData) {
      const person = item.related_people as any;
      if (person) {
        related.push({
          name: person.name ?? "",
          avatar: person.avatar ?? "",
          affiliation: person.affiliation ?? "",
        });
      }
    }
  }

  return {
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    image: row.image ?? "",
    url: row.url ?? "",
    related,
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  };
}

/**
 * Fetch all highlights from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of highlights
 */
export async function fetchHighlights(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<Highlight[]> {
  try {
    let query = supabase
      .from("highlights")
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
      console.error("Error fetching highlights:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    // Transform each highlight (including fetching related people)
    const highlights = await Promise.all(
      data.map((row) => transformHighlight(row))
    );

    return highlights;
  } catch (error) {
    console.error("Error fetching highlights:", error);
    return [];
  }
}

/**
 * Fetch all highlights from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of highlights
 */
export async function fetchHighlightsServer(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<Highlight[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("highlights")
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
      console.error("Error fetching highlights (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    // Transform each highlight (including fetching related people)
    const highlights = await Promise.all(
      data.map(async (row) => {
        const { data: relatedData } = await serverClient
          .from("highlight_related")
          .select("related_person_id, related_people(*)")
          .eq("highlight_id", row.id);

        const related: Related[] = [];
        if (relatedData) {
          for (const item of relatedData) {
            const person = item.related_people as any;
            if (person) {
              related.push({
                name: person.name ?? "",
                avatar: person.avatar ?? "",
                affiliation: person.affiliation ?? "",
              });
            }
          }
        }

        return {
          id: row.id,
          title: row.title,
          description: row.description ?? "",
          image: row.image ?? "",
          url: row.url ?? "",
          related,
          public: row.public ?? true,
          featured: row.featured ?? false,
          priority: row.priority ?? 0,
        };
      })
    );

    return highlights;
  } catch (error) {
    console.error("Error fetching highlights (server):", error);
    return [];
  }
}
