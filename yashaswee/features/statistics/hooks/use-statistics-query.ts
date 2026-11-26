import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { Stat } from "@/types";

import { fetchStatistics } from "../lib/statistics";
import { useStatisticsStore } from "../store/statistics-store";

interface StatisticsFilters {
  limit?: number;
}

const query = createCollectionQuery<Stat, StatisticsFilters>({
  resource: "statistics",
  fetcher: fetchStatistics,
  store: useStatisticsStore,
});

export const statisticsQueryKeys = query.queryKeys;
export const useStatisticsQuery = query.useCollectionQuery;
export const useRefetchStatistics = query.useRefetchCollection;
