/**
 * Certifications Feature
 * Central export point for all certifications-related functionality
 */

// Components
export { Certifications } from "./components/certifications";
export type { CertificationsProps } from "./components/certifications";

// Hooks
export {
  useCertificationsQuery,
  useRefetchCertifications,
  certificationsQueryKeys,
} from "./hooks/use-certifications-query";

// Store
export { useCertificationsStore } from "./store/certifications-store";

// Data fetching
export {
  fetchCertifications,
  fetchCertificationsServer,
} from "./lib/certifications";

// Data
export { CERTIFICATIONS } from "./data/certifications";
export type { CertificationItem } from "./data/certifications";
