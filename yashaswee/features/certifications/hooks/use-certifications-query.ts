import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { CertificationItem } from "@/types";

import { fetchCertifications } from "../lib/certifications";
import { useCertificationsStore } from "../store/certifications-store";

interface CertificationFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const query = createCollectionQuery<CertificationItem, CertificationFilters>({
  resource: "certifications",
  fetcher: fetchCertifications,
  store: useCertificationsStore,
});

export const certificationsQueryKeys = query.queryKeys;
export const useCertificationsQuery = query.useCollectionQuery;
export const useRefetchCertifications = query.useRefetchCollection;
