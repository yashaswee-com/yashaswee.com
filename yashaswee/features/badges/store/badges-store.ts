import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { Badge } from "@/types";

export const useBadgesStore = createCollectionStore<Badge>("badges");
