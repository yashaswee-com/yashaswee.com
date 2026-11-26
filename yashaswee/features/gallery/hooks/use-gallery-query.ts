import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { GalleryItem } from "@/types";

import { fetchGalleryItems } from "../lib/gallery";
import { useGalleryStore } from "../store/gallery-store";

interface GalleryFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const query = createCollectionQuery<GalleryItem, GalleryFilters>({
  resource: "gallery",
  fetcher: fetchGalleryItems,
  store: useGalleryStore,
});

export const galleryQueryKeys = query.queryKeys;
export const useGalleryQuery = query.useCollectionQuery;
export const useRefetchGallery = query.useRefetchCollection;
