/**
 * CTA Feature
 * Central export point for all CTA-related functionality
 */

// Components
export { Cta } from "./components/cta";

// Hooks
export {
  useCtaQuery,
  useRefetchCta,
  ctaQueryKeys,
} from "./hooks/use-cta-query";

// Store
export { useCtaStore } from "./store/cta-store";

// Data fetching
export { fetchCta, fetchCtaServer } from "./lib/cta";

// Data
export { CTA } from "./data/cta";
export type { CtaProps } from "./data/cta";
