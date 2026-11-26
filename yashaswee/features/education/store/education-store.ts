import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { EducationItem } from "@/types";

export const useEducationStore =
  createCollectionStore<EducationItem>("education");
