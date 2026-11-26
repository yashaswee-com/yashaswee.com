import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { Badge } from "@/types";
import type { Database } from "@/types/supabase";

type BadgeRow = Database["public"]["Tables"]["badges"]["Row"];

interface BadgeFilters {
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  BadgeRow,
  Badge,
  BadgeFilters
>({
  resource: "badges",
  query: (client, options) => {
    let query = client
      .from("badges")
      .select("*")
      .order("issue_date", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    return query;
  },
  map: (row) => ({
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    image: row.image ?? "",
    platform: row.platform ?? "",
    issueDate: row.issue_date ?? "",
    className: row.class_name ?? undefined,
  }),
});

export const fetchBadges = repository.browser;
export const fetchBadgesServer = repository.server;
