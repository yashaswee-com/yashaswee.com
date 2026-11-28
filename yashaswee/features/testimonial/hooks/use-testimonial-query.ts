import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { TestimonialItem } from "@/types";

import { fetchTestimonials } from "../lib/testimonial";

interface TestimonialFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const query = createCollectionQuery<TestimonialItem, TestimonialFilters>({
  resource: "testimonials",
  fetcher: fetchTestimonials,
});

export const testimonialQueryKeys = query.queryKeys;
export const useTestimonialQuery = query.useCollectionQuery;
export const useRefetchTestimonial = query.useRefetchCollection;
