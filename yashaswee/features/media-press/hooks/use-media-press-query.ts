import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { Post } from "@/types";

import { fetchMediaPress } from "../lib/media-press";

interface MediaPressFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const query = createCollectionQuery<Post, MediaPressFilters>({
  resource: "media-press",
  fetcher: fetchMediaPress,
});

export const mediaPressQueryKeys = query.queryKeys;
export const useMediaPressQuery = query.useCollectionQuery;
export const useRefetchMediaPress = query.useRefetchCollection;
