import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { Highlight } from "@/types";

export const useHighlightsStore =
  createCollectionStore<Highlight>("highlights");
