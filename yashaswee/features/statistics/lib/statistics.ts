import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { Stat } from "@/types";
import type { Database } from "@/types/supabase";

type StatisticsRow = Database["public"]["Tables"]["statistics"]["Row"];

interface StatisticsFilters {
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  StatisticsRow,
  Stat,
  StatisticsFilters
>({
  resource: "statistics",
  query: (client, options) => {
    let query = client
      .from("statistics")
      .select("*")
      .order("created_at", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    return query;
  },
  map: (row) => ({
    id: row.id,
    value: Number(row.value) || 0,
    prefix: row.prefix ?? undefined,
    unit: row.unit ?? "",
    label: row.label ?? "",
  }),
});

export const fetchStatistics = repository.browser;
export const fetchStatisticsServer = repository.server;
