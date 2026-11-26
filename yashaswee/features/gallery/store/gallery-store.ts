import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { GalleryItem } from "@/types";

export const useGalleryStore = createCollectionStore<GalleryItem>("gallery");
