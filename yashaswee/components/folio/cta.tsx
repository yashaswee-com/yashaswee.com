import { Cta as CtaFeature } from "@/features/cta";

interface CtaProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  buttonIcon?: React.ReactNode;
  items?: string[];
}

const Cta = (props: CtaProps) => {
  return <CtaFeature {...props} />;
};

export { Cta };
