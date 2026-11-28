/**
 * FAQs Feature
 * Central export point for all FAQs-related functionality
 */

// Components
export { Faq } from "./components/faq";
export type { FaqProps } from "./components/faq";

// Hooks
export {
  useFaqsQuery,
  useRefetchFaqs,
  faqsQueryKeys,
} from "./hooks/use-faqs-query";

// Store

// Data fetching
export { fetchFaqs, fetchFaqsServer } from "./lib/faqs";

// Data
export { FAQS } from "./data/faq";
export type { FaqItem } from "./data/faq";
