import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { FaqItem } from "@/types";
import type { Database } from "@/types/supabase";

type FaqRow = Database["public"]["Tables"]["faqs"]["Row"];

interface FaqFilters {
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  FaqRow,
  FaqItem,
  FaqFilters
>({
  resource: "faqs",
  query: (client, options) => {
    let query = client
      .from("faqs")
      .select("*")
      .order("created_at", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    return query;
  },
  map: (row) => ({
    id: row.id,
    question: row.question ?? "",
    answer: row.answer ?? "",
  }),
});

export const fetchFaqs = repository.browser;
export const fetchFaqsServer = repository.server;
