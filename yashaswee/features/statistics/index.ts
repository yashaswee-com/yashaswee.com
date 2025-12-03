/**
 * Statistics Feature
 * Central export point for all statistics-related functionality
 */

// Components
export { Statistics } from "./components/statistics";
export type { StatisticsProps } from "./components/statistics";

// Hooks
export {
  useStatisticsQuery,
  useRefetchStatistics,
  statisticsQueryKeys,
} from "./hooks/use-statistics-query";

// Store
export { useStatisticsStore } from "./store/statistics-store";

// Data fetching
export { fetchStatistics, fetchStatisticsServer } from "./lib/statistics";

// Data
export { STATISTICS } from "./data/statistics";
export type { Stat } from "./data/statistics";
