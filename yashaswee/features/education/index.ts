/**
 * Education Feature
 * Central export point for all education-related functionality
 */

// Components
export { Education } from "./components/education";
export type { EducationProps } from "./components/education";

// Hooks
export {
  useEducationQuery,
  useRefetchEducation,
  educationQueryKeys,
} from "./hooks/use-education-query";

// Store
export { useEducationStore } from "./store/education-store";

// Data fetching
export { fetchEducation, fetchEducationServer } from "./lib/education";

// Data
export { EDUCATION } from "./data/education";
export type { EducationItem } from "./data/education";
