import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { FaqItem } from "@/types";

import { fetchFaqs } from "../lib/faqs";

interface FaqFilters {
  limit?: number;
}

const query = createCollectionQuery<FaqItem, FaqFilters>({
  resource: "faqs",
  fetcher: fetchFaqs,
});

export const faqsQueryKeys = query.queryKeys;
export const useFaqsQuery = query.useCollectionQuery;
export const useRefetchFaqs = query.useRefetchCollection;
