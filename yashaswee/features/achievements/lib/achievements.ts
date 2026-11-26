import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { Achievement } from "@/types";
import type { Database } from "@/types/supabase";

type AchievementRow = Database["public"]["Tables"]["achievements"]["Row"];

interface AchievementFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  AchievementRow,
  Achievement,
  AchievementFilters
>({
  resource: "achievements",
  query: (client, options) => {
    let query = client
      .from("achievements")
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
    description: row.description ?? "",
    type: row.type ?? undefined,
    assetUrl: row.asset_url ?? undefined,
    thumbnailUrl: row.thumbnail_url ?? undefined,
    image: row.image ?? undefined,
    url: row.url ?? "",
    number: row.number ?? "",
    date: row.date ?? "",
    status: row.status ?? "",
    category: row.category ?? "",
    rank: row.rank ?? 0,
    cashPrize: row.cash_prize ?? 0,
    currency: row.currency ?? "INR",
    icon: row.icon ?? "",
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  }),
});

export const fetchAchievements = repository.browser;
export const fetchAchievementsServer = repository.server;
