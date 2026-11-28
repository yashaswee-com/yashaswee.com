import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { Logo } from "@/types";

import { fetchLogos } from "../lib/logos";

interface LogoFilters {
  limit?: number;
}

const query = createCollectionQuery<Logo, LogoFilters>({
  resource: "logos",
  fetcher: fetchLogos,
});

export const logosQueryKeys = query.queryKeys;
export const useLogosQuery = query.useCollectionQuery;
export const useRefetchLogos = query.useRefetchCollection;
