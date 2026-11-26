import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { Logo } from "@/types";
import type { Database } from "@/types/supabase";

type LogoRow = Database["public"]["Tables"]["logos"]["Row"];

interface LogoFilters {
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  LogoRow,
  Logo,
  LogoFilters
>({
  resource: "logos",
  query: (client, options) => {
    let query = client
      .from("logos")
      .select("*")
      .order("created_at", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    return query;
  },
  map: (row) => ({
    id: row.id,
    description: row.description ?? "",
    image: row.image ?? "",
    className: row.class_name ?? undefined,
  }),
});

export const fetchLogos = repository.browser;
export const fetchLogosServer = repository.server;
