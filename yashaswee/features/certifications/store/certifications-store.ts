import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { CertificationItem } from "@/types";

export const useCertificationsStore =
  createCollectionStore<CertificationItem>("certifications");
