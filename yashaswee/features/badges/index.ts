/**
 * Badges Feature
 * Central export point for all badges-related functionality
 */

// Components
export { Badges } from "./components/badges";
export type { BadgesProps } from "./components/badges";

// Hooks
export {
  useBadgesQuery,
  useRefetchBadges,
  badgesQueryKeys,
} from "./hooks/use-badges-query";

// Store
export { useBadgesStore } from "./store/badges-store";

// Data fetching
export { fetchBadges, fetchBadgesServer } from "./lib/badges";

// Data
export { BADGES } from "./data/badges";

