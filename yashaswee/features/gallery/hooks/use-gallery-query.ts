import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { GalleryItem } from "@/types";

import { fetchGalleryItems } from "../lib/gallery";

interface GalleryFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const query = createCollectionQuery<GalleryItem, GalleryFilters>({
  resource: "gallery",
  fetcher: fetchGalleryItems,
});

export const galleryQueryKeys = query.queryKeys;
export const useGalleryQuery = query.useCollectionQuery;
export const useRefetchGallery = query.useRefetchCollection;
