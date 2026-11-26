import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { PositionOfResponsibilityItem } from "@/types";
import type { Database } from "@/types/supabase";

type PositionRow =
  Database["public"]["Tables"]["positions_of_responsibility"]["Row"];
type MetricRow = Database["public"]["Tables"]["metrics"]["Row"];
type PositionWithMetrics = PositionRow & {
  position_metrics: Array<{
    metric_id: string;
    metrics: MetricRow | null;
  }>;
};

interface PositionFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  PositionWithMetrics,
  PositionOfResponsibilityItem,
  PositionFilters
>({
  resource: "positions of responsibility",
  query: (client, options) => {
    let query = client
      .from("positions_of_responsibility")
      .select("*, position_metrics (metric_id, metrics (*))")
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

    return query.returns<PositionWithMetrics[]>();
  },
  map: (row) => ({
    id: row.id,
    title: row.title,
    description: row.description,
    content: row.content,
    image: row.image,
    author: row.author,
    role: row.role,
    organization: row.organization,
    logo: row.logo ?? "",
    metrics: row.position_metrics.flatMap(({ metrics: metric }) =>
      metric
        ? [
            {
              value: Number(metric.value) || 0,
              unit: metric.unit,
              label: metric.label,
              description: metric.description ?? "",
            },
          ]
        : []
    ),
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  }),
});

export const fetchPositionsOfResponsibility = repository.browser;
export const fetchPositionsOfResponsibilityServer = repository.server;
