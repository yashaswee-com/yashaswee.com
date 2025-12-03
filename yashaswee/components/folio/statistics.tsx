import { Statistics as StatisticsFeature } from "@/features/statistics";
import type { StatisticsProps as StatisticsFeatureProps } from "@/features/statistics";

interface StatisticsProps {
  heading?: string;
  description?: string;
  stats?: StatisticsFeatureProps["stats"];
}

const Statistics = (props: StatisticsProps) => {
  return <StatisticsFeature {...props} />;
};

export { Statistics };
