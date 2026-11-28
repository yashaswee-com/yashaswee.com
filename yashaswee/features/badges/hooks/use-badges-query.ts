import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { Badge } from "@/types";

import { fetchBadges } from "../lib/badges";

interface BadgeFilters {
  limit?: number;
}

const query = createCollectionQuery<Badge, BadgeFilters>({
  resource: "badges",
  fetcher: fetchBadges,
});

export const badgesQueryKeys = query.queryKeys;
export const useBadgesQuery = query.useCollectionQuery;
export const useRefetchBadges = query.useRefetchCollection;
