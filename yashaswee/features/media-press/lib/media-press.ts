import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { Post } from "@/types";
import type { Database } from "@/types/supabase";

type MediaPressRow = Database["public"]["Tables"]["media_press"]["Row"];

interface MediaPressFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  MediaPressRow,
  Post,
  MediaPressFilters
>({
  resource: "media press",
  query: (client, options) => {
    let query = client
      .from("media_press")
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
    summary: row.summary ?? "",
    publisher: row.publisher ?? "",
    publisherLogo: row.publisher_logo ?? "",
    date: row.date ? new Date(row.date).toISOString().split("T")[0] : "",
    author: row.author ?? "",
    authorAvatar: row.author_avatar ?? "",
    authorRole: row.author_role ?? "",
    url: row.url ?? "",
    image: row.image ?? undefined,
    tags: row.tags ?? undefined,
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  }),
});

export const fetchMediaPress = repository.browser;
export const fetchMediaPressServer = repository.server;
