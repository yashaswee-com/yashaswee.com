import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { Post } from "@/types";

export const useMediaPressStore = createCollectionStore<Post>("media-press");
