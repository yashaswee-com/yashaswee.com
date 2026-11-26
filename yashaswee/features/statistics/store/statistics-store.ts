import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { Stat } from "@/types";

export const useStatisticsStore = createCollectionStore<Stat>("statistics");
