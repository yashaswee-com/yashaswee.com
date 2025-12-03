/**
 * Gallery Feature
 * Central export point for all gallery-related functionality
 */

// Components
export { Gallery } from "./components/gallery";
export type { GalleryProps } from "./components/gallery";

// Hooks
export {
  useGalleryQuery,
  useRefetchGallery,
  galleryQueryKeys,
} from "./hooks/use-gallery-query";

// Data fetching
export { fetchGalleryItems, fetchGalleryItemsServer } from "./lib/gallery";

// Data
export { GALLERY_ITEMS } from "./data/gallery";
