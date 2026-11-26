import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { TestimonialItem } from "@/types";

export const useTestimonialStore =
  createCollectionStore<TestimonialItem>("testimonial");
