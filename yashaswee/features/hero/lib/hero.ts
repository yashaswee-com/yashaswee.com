import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { HeroItem } from "@/types";
import type { Database } from "@/types/supabase";

type HeroRow = Database["public"]["Tables"]["hero"]["Row"];

interface HeroFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  HeroRow,
  HeroItem,
  HeroFilters
>({
  resource: "hero",
  query: (client, options) => {
    let query = client
      .from("hero")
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
    id: String(row.id),
    title: String(row.title ?? ""),
    description: row.description ? String(row.description) : undefined,
    type: (row.type as "image" | "video") ?? "image",
    assetUrl: String(row.asset_url ?? ""),
    thumbnailUrl: String(row.thumbnail_url ?? row.asset_url ?? ""),
    href: row.href ? String(row.href) : undefined,
    category: String(row.category ?? ""),
    public: Boolean(row.public ?? true),
    featured: Boolean(row.featured ?? false),
    priority: Number(row.priority ?? 0),
  }),
});

export const fetchHero = repository.browser;
export const fetchHeroServer = repository.server;
