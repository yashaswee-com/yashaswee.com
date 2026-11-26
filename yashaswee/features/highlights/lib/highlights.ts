import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { Highlight } from "@/types";
import type { Database } from "@/types/supabase";

type HighlightRow = Database["public"]["Tables"]["highlights"]["Row"];
type RelatedPersonRow = Database["public"]["Tables"]["related_people"]["Row"];

type HighlightWithRelations = HighlightRow & {
  highlight_related: Array<{
    related_person_id: string;
    related_people: RelatedPersonRow | null;
  }>;
};

interface HighlightFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  HighlightWithRelations,
  Highlight,
  HighlightFilters
>({
  resource: "highlights",
  query: (client, options) => {
    let query = client
      .from("highlights")
      .select("*, highlight_related (related_person_id, related_people (*))")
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

    return query.returns<HighlightWithRelations[]>();
  },
  map: (row) => ({
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    image: row.image ?? "",
    url: row.url ?? "",
    related: row.highlight_related.flatMap(({ related_people: person }) =>
      person
        ? [
            {
              name: person.name,
              avatar: person.avatar ?? "",
              affiliation: person.affiliation ?? "",
            },
          ]
        : []
    ),
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  }),
});

export const fetchHighlights = repository.browser;
export const fetchHighlightsServer = repository.server;
