/**
 * Footer Feature
 * Central export point for all footer-related functionality
 */

// Components
export { Footer } from "./components/footer";

// Hooks
export { useFooterQuery, useRefetchFooter } from "./hooks/use-footer-query";

// Store
export { useFooterStore } from "./store/footer-store";

// Data fetching
export { fetchFooter, fetchFooterServer } from "./lib/footer";

// Data
export { FOOTER_SECTIONS } from "./data/footer";
export type { FooterSection } from "./data/footer";
