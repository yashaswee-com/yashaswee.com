/**
 * Achievements Feature
 * Central export point for all achievements-related functionality
 */

// Components
export { Achievements } from "./components/achievements";
export type { AchievementsProps } from "./components/achievements";

// Hooks
export {
  useAchievementsQuery,
  useRefetchAchievements,
  achievementsQueryKeys,
} from "./hooks/use-achievements-query";

// Store
export { useAchievementsStore } from "./store/achievements-store";

// Data fetching
export { fetchAchievements, fetchAchievementsServer } from "./lib/achievements";

// Data
export { ACHIEVEMENTS } from "./data/achievements";
export type { Achievement } from "./data/achievements";

