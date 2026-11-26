import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { TestimonialItem } from "@/types";
import type { Database } from "@/types/supabase";

type TestimonialRow = Database["public"]["Tables"]["testimonials"]["Row"];

interface TestimonialFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  TestimonialRow,
  TestimonialItem,
  TestimonialFilters
>({
  resource: "testimonials",
  query: (client, options) => {
    let query = client
      .from("testimonials")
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
    name: row.name ?? "",
    role: row.role ?? "",
    content: row.content ?? "",
    rating: row.rating ?? 5,
    image: row.image ?? "",
    type: row.type ?? "",
    profile: row.profile ?? "",
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  }),
});

export const fetchTestimonials = repository.browser;
export const fetchTestimonialsServer = repository.server;
