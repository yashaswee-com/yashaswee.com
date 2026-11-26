import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { GalleryItem } from "@/types";
import type { Database } from "@/types/supabase";

type GalleryRow = Database["public"]["Tables"]["gallery"]["Row"];

interface GalleryFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  GalleryRow,
  GalleryItem,
  GalleryFilters
>({
  resource: "gallery",
  query: (client, options) => {
    let query = client
      .from("gallery")
      .select("*")
      .order("priority", { ascending: false });

    if (options?.public !== undefined) {
      query = query.eq("public", options.public);
    }
    if (options?.featured !== undefined) {
      query = query.eq("featured", options.featured);
    }
    if (options?.limit) {
      query = query.limit(options.limit);
    }

    return query;
  },
  map: (row) => ({
    id: row.id,
    title: row.title,
    description: row.description ?? undefined,
    type: row.type ?? undefined,
    assetUrl: row.asset_url ?? undefined,
    thumbnailUrl: row.thumbnail_url ?? undefined,
    image: row.image ?? undefined,
    href: row.href ?? undefined,
    category: row.category ?? "",
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  }),
});

export const fetchGalleryItems = repository.browser;
export const fetchGalleryItemsServer = repository.server;
