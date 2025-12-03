/**
 * Gallery Data Fetching
 * Fetches gallery items from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { GalleryItem } from "@/types";

/**
 * Transform database row to GalleryItem type
 */
interface GalleryRow {
  id: string;
  title: string;
  description?: string | null;
  type?: string | null;
  asset_url?: string | null;
  thumbnail_url?: string | null;
  image?: string | null;
  href?: string | null;
  category?: string | null;
  public?: boolean | null;
  featured?: boolean | null;
  priority?: number | null;
}

function transformGalleryItem(row: GalleryRow): GalleryItem {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? undefined,
    type: row.type as "image" | "video" | undefined,
    assetUrl: row.asset_url ?? undefined,
    thumbnailUrl: row.thumbnail_url ?? undefined,
    image: row.image ?? undefined,
    href: row.href ?? undefined,
    category: row.category ?? "",
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  };
}

/**
 * Fetch all gallery items from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of gallery items
 */
export async function fetchGalleryItems(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<GalleryItem[]> {
  try {
    let query = supabase
      .from("gallery")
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
      console.error("Error fetching gallery items:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformGalleryItem);
  } catch (error) {
    console.error("Error fetching gallery items:", error);
    return [];
  }
}

/**
 * Fetch all gallery items from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of gallery items
 */
export async function fetchGalleryItemsServer(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<GalleryItem[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("gallery")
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
      console.error("Error fetching gallery items (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformGalleryItem);
  } catch (error) {
    console.error("Error fetching gallery items (server):", error);
    return [];
  }
}
