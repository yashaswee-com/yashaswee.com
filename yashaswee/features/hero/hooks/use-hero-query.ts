import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { HeroItem } from "@/types";

import { fetchHero } from "../lib/hero";
import { useHeroStore } from "../store/hero-store";

interface HeroFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const query = createCollectionQuery<HeroItem, HeroFilters>({
  resource: "hero",
  fetcher: fetchHero,
  store: useHeroStore,
});

export const heroQueryKeys = query.queryKeys;
export const useHeroQuery = query.useCollectionQuery;
export const useRefetchHero = query.useRefetchCollection;
