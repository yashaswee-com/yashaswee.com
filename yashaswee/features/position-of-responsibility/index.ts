/**
 * Position of Responsibility Feature
 * Central export point for all position-of-responsibility-related functionality
 */

// Components
export { PositionOfResponsibilities } from "./components/position-of-responsibility";
export type { PositionOfResponsibilityProps } from "./components/position-of-responsibility";

// Hooks
export {
  usePositionsOfResponsibilityQuery,
  useRefetchPositionsOfResponsibility,
  positionsOfResponsibilityQueryKeys,
} from "./hooks/use-position-of-responsibility-query";

// Store
export { usePositionOfResponsibilityStore } from "./store/position-of-responsibility-store";

// Data fetching
export {
  fetchPositionsOfResponsibility,
  fetchPositionsOfResponsibilityServer,
} from "./lib/position-of-responsibility";

// Data
export { POSITIONS_OF_RESPONSIBILITY } from "./data/position-of-responsibility";
export type {
  PositionOfResponsibilityItem,
  Metric,
} from "./data/position-of-responsibility";
