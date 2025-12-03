import { Testimonial as TestimonialFeature } from "@/features/testimonial";
import type { TestimonialProps as TestimonialFeatureProps } from "@/features/testimonial";

interface TestimonialProps {
  heading?: string;
  description?: string;
  testimonials?: TestimonialFeatureProps["testimonials"];
}

const Testimonial = (props: TestimonialProps) => {
  return <TestimonialFeature {...props} />;
};

export { Testimonial };
