import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { EducationItem } from "@/types";

import { fetchEducation } from "../lib/education";
import { useEducationStore } from "../store/education-store";

interface EducationFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const query = createCollectionQuery<EducationItem, EducationFilters>({
  resource: "education",
  fetcher: fetchEducation,
  store: useEducationStore,
});

export const educationQueryKeys = query.queryKeys;
export const useEducationQuery = query.useCollectionQuery;
export const useRefetchEducation = query.useRefetchCollection;
