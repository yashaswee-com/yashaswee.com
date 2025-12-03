import { Faq as FaqFeature } from "@/features/faqs";

interface FaqProps {
  heading?: string;
  description?: string;
  items?: Parameters<typeof FaqFeature>[0]["items"];
}

const Faq = (props: FaqProps) => {
  return <FaqFeature {...props} />;
};

export { Faq };
