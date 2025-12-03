/**
 * Highlights Feature
 * Central export point for all highlights-related functionality
 */

// Components
export { Highlights } from "./components/highlights";
export type { HighlightsProps } from "./components/highlights";

// Hooks
export {
  useHighlightsQuery,
  useRefetchHighlights,
  highlightsQueryKeys,
} from "./hooks/use-highlights-query";

// Store
export { useHighlightsStore } from "./store/highlights-store";

// Data fetching
export { fetchHighlights, fetchHighlightsServer } from "./lib/highlights";

// Data
export { HIGHLIGHTS, FEATURED_HIGHLIGHT } from "./data/highlights";
export type { Highlight } from "./data/highlights";
