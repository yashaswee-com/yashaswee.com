import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { Logo } from "@/types";

export const useLogosStore = createCollectionStore<Logo>("logos");
