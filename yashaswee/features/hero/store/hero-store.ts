import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { HeroItem } from "@/types";

export const useHeroStore = createCollectionStore<HeroItem>("hero");
