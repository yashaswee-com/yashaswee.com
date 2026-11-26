import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { Highlight } from "@/types";

import { fetchHighlights } from "../lib/highlights";
import { useHighlightsStore } from "../store/highlights-store";

interface HighlightFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const query = createCollectionQuery<Highlight, HighlightFilters>({
  resource: "highlights",
  fetcher: fetchHighlights,
  store: useHighlightsStore,
});

export const highlightsQueryKeys = query.queryKeys;
export const useHighlightsQuery = query.useCollectionQuery;
export const useRefetchHighlights = query.useRefetchCollection;
