import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { PositionOfResponsibilityItem } from "@/types";

import { fetchPositionsOfResponsibility } from "../lib/position-of-responsibility";
import { usePositionOfResponsibilityStore } from "../store/position-of-responsibility-store";

interface PositionOfResponsibilityFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const query = createCollectionQuery<
  PositionOfResponsibilityItem,
  PositionOfResponsibilityFilters
>({
  resource: "positions-of-responsibility",
  fetcher: fetchPositionsOfResponsibility,
  store: usePositionOfResponsibilityStore,
});

export const positionsOfResponsibilityQueryKeys = query.queryKeys;
export const usePositionsOfResponsibilityQuery = query.useCollectionQuery;
export const useRefetchPositionsOfResponsibility = query.useRefetchCollection;
