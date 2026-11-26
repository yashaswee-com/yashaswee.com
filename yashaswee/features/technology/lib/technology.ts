import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { TechnologyItem } from "@/types";
import type { Database } from "@/types/supabase";

type TechnologyRow = Database["public"]["Tables"]["technologies"]["Row"];

interface TechnologyFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  TechnologyRow,
  TechnologyItem,
  TechnologyFilters
>({
  resource: "technology",
  query: (client, options) => {
    let query = client
      .from("technologies")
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
    icon: row.icon ?? "",
    label: row.label ?? "",
    description: row.description ?? "",
    href: row.href ?? "",
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  }),
});

export const fetchTechnologies = repository.browser;
export const fetchTechnologiesServer = repository.server;
