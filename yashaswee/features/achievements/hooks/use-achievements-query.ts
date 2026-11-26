import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { Achievement } from "@/types";

import { fetchAchievements } from "../lib/achievements";
import { useAchievementsStore } from "../store/achievements-store";

interface AchievementsFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const query = createCollectionQuery<Achievement, AchievementsFilters>({
  resource: "achievements",
  fetcher: fetchAchievements,
  store: useAchievementsStore,
});

export const achievementsQueryKeys = query.queryKeys;
export const useAchievementsQuery = query.useCollectionQuery;
export const useRefetchAchievements = query.useRefetchCollection;
