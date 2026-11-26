import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { TechnologyItem } from "@/types";

export const useTechnologyStore =
  createCollectionStore<TechnologyItem>("technology");
