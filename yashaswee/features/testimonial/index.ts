/**
 * Testimonial Feature
 * Central export point for all testimonial-related functionality
 */

// Components
export { Testimonial } from "./components/testimonial";
export type { TestimonialProps } from "./components/testimonial";

// Hooks
export {
  useTestimonialQuery,
  useRefetchTestimonial,
  testimonialQueryKeys,
} from "./hooks/use-testimonial-query";

// Store
export { useTestimonialStore } from "./store/testimonial-store";

// Data fetching
export { fetchTestimonials, fetchTestimonialsServer } from "./lib/testimonial";

// Data
export { TESTIMONIALS } from "./data/testimonial";
export type { TestimonialItem } from "./data/testimonial";
