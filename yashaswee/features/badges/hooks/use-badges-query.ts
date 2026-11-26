import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { Badge } from "@/types";

import { fetchBadges } from "../lib/badges";
import { useBadgesStore } from "../store/badges-store";

interface BadgeFilters {
  limit?: number;
}

const query = createCollectionQuery<Badge, BadgeFilters>({
  resource: "badges",
  fetcher: fetchBadges,
  store: useBadgesStore,
});

export const badgesQueryKeys = query.queryKeys;
export const useBadgesQuery = query.useCollectionQuery;
export const useRefetchBadges = query.useRefetchCollection;
