/**
 * Constants Feature
 * Central export point for all constants-related functionality
 */

// Hooks
export {
  useConstantsQuery,
  useRefetchConstants,
} from "./hooks/use-constants-query";
export type { PersonFromDB } from "./hooks/use-constants-query";

// Store

// Data fetching
export { fetchConstants, fetchConstantsServer } from "./lib/constants";

// Data
export { SITE, PROFILE, EDUCATOR, AUTHOR } from "./data/constants";
