import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { PositionOfResponsibilityItem } from "@/types";

export const usePositionOfResponsibilityStore =
  createCollectionStore<PositionOfResponsibilityItem>(
    "position-of-responsibility"
  );
