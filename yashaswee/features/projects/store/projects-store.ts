import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { Project } from "@/types";

export const useProjectsStore = createCollectionStore<Project>("projects");
