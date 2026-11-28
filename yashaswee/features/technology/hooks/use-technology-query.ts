import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { TechnologyItem } from "@/types";

import { fetchTechnologies } from "../lib/technology";

interface TechnologyFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const query = createCollectionQuery<TechnologyItem, TechnologyFilters>({
  resource: "technology",
  fetcher: fetchTechnologies,
});

export const technologyQueryKeys = query.queryKeys;
export const useTechnologyQuery = query.useCollectionQuery;
export const useRefetchTechnology = query.useRefetchCollection;
