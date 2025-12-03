/**
 * Hero Feature
 * Central export point for all hero-related functionality
 */

// Components
export { CarouselHero } from "./components/carousel-hero";
export type { GalleryProps } from "./components/carousel-hero";

// Hooks
export {
  useHeroQuery,
  useRefetchHero,
  heroQueryKeys,
} from "./hooks/use-hero-query";

// Store
export { useHeroStore } from "./store/hero-store";

// Data fetching
export { fetchHero, fetchHeroServer } from "./lib/hero";

// Data
export { HERO_ITEMS } from "./data/hero";
