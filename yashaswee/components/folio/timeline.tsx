import { Timeline as TimelineFeature } from "@/features/timeline";
import type { TimelineProps as TimelineFeatureProps } from "@/features/timeline";

export interface TimelineProps {
  title?: string;
  description?: string;
  entries?: TimelineFeatureProps["entries"];
  className?: string;
}

const Timeline = (props: TimelineProps) => {
  return <TimelineFeature {...props} />;
};

export { Timeline };
