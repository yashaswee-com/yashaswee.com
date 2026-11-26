import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { Logo } from "@/types";

import { fetchLogos } from "../lib/logos";
import { useLogosStore } from "../store/logos-store";

interface LogoFilters {
  limit?: number;
}

const query = createCollectionQuery<Logo, LogoFilters>({
  resource: "logos",
  fetcher: fetchLogos,
  store: useLogosStore,
});

export const logosQueryKeys = query.queryKeys;
export const useLogosQuery = query.useCollectionQuery;
export const useRefetchLogos = query.useRefetchCollection;
