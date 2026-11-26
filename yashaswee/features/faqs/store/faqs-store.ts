import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { FaqItem } from "@/types";

export const useFaqsStore = createCollectionStore<FaqItem>("faqs");
