import { Technology as TechnologyFeature } from "@/features/technology";
import type { TechnologyProps as TechnologyFeatureProps } from "@/features/technology";

interface TechnologyProps {
  technologies?: TechnologyFeatureProps["technologies"];
  title?: string;
  description?: string;
}

const Technology = (props: TechnologyProps) => {
  return <TechnologyFeature {...props} />;
};

export { Technology };
