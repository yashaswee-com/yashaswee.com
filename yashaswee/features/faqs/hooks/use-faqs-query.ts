import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { FaqItem } from "@/types";

import { fetchFaqs } from "../lib/faqs";
import { useFaqsStore } from "../store/faqs-store";

interface FaqFilters {
  limit?: number;
}

const query = createCollectionQuery<FaqItem, FaqFilters>({
  resource: "faqs",
  fetcher: fetchFaqs,
  store: useFaqsStore,
});

export const faqsQueryKeys = query.queryKeys;
export const useFaqsQuery = query.useCollectionQuery;
export const useRefetchFaqs = query.useRefetchCollection;
