import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { EducationItem } from "@/types";
import type { Database } from "@/types/supabase";

type EducationRow = Database["public"]["Tables"]["education"]["Row"];

interface EducationFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  EducationRow,
  EducationItem,
  EducationFilters
>({
  resource: "education",
  query: (client, options) => {
    let query = client
      .from("education")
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
    organization: row.organization ?? "",
    icon: row.icon ?? "",
    duration: row.duration ?? "",
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  }),
});

export const fetchEducation = repository.browser;
export const fetchEducationServer = repository.server;
