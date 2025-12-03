import { PositionOfResponsibilities as PositionOfResponsibilitiesFeature } from "@/features/position-of-responsibility";
import type { PositionOfResponsibilityProps } from "@/features/position-of-responsibility";

interface PositionOfResponsibilitiesProps {
  title?: string;
  description?: string;
  positionItems?: PositionOfResponsibilityProps["positionItems"];
}

const PositionOfResponsibilities = (props: PositionOfResponsibilitiesProps) => {
  return <PositionOfResponsibilitiesFeature {...props} />;
};

export { PositionOfResponsibilities };
