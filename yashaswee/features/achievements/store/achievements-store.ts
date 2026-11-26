import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { Achievement } from "@/types";

export const useAchievementsStore =
  createCollectionStore<Achievement>("achievements");
