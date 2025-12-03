/**
 * Timeline Feature
 * Central export point for all timeline-related functionality
 */

// Components
export { Timeline } from "./components/timeline";
export type { TimelineProps } from "./components/timeline";

// Hooks
export {
  useTimelineQuery,
  useRefetchTimeline,
  timelineQueryKeys,
} from "./hooks/use-timeline-query";

// Store
export { useTimelineStore } from "./store/timeline-store";

// Data fetching
export {
  fetchTimelineEntries,
  fetchTimelineEntriesServer,
} from "./lib/timeline";

// Data
export { TIMELINE_ITEMS } from "./data/timeline";
export type { TimelineEntry } from "./data/timeline";
