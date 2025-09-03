import { RocketIcon, StarIcon } from "@radix-ui/react-icons";

import {
  ArcTimeline,
  ArcTimelineItem,
} from "@/components/magicui/arc-timeline";
import { cn } from "@/lib/utils";

export function ArcTimelineDemo() {
  return (
    <ArcTimeline
      className={cn(
        "[--step-line-active-color:#888888] dark:[--step-line-active-color:#9780ff]",
        "[--step-line-inactive-color:#b1b1b1] dark:[--step-line-inactive-color:#737373]",
        "[--placeholder-line-color:#a1a1a1] dark:[--placeholder-line-color:#737373]",
        "[--icon-active-color:#555555] dark:[--icon-active-color:#d4d4d4]",
        "[--icon-inactive-color:#a3a3a3] dark:[--icon-inactive-color:#a3a3a3]",
        "[--time-active-color:#555555] dark:[--time-active-color:#d4d4d4]",
        "[--time-inactive-color:#a3a3a3] dark:[--time-inactive-color:#a3a3a3]",
        "[--description-color:#555555] dark:[--description-color:#d4d4d4]"
      )}
      data={TIMELINE}
      defaultActiveStep={{ time: "2025 Q2", stepIndex: 0 }}
      arcConfig={{
        circleWidth: 4500,
        angleBetweenMinorSteps: 0.4,
        lineCountFillBetweenSteps: 8,
        boundaryPlaceholderLinesCount: 50,
      }}
    />
  );
}

const TIMELINE: ArcTimelineItem[] = [
  {
    time: "2022",
    steps: [
      {
        icon: <RocketIcon width={20} height={20} />,
        content: "August 3 : Joined Lovely Professional University",
      },
    ],
  },
  {
    time: "2023",
    steps: [
      {
        icon: <StarIcon width={20} height={20} />,
        content: "January 1 : Founded Final Take",
      },
    ],
  },
  {
    time: "2024",
    steps: [
      {
        icon: <StarIcon width={20} height={20} />,
        content:
          "December 12 : Won Smart India Hackathon Senior Software Edition '24",
      },
    ],
  },
  {
    time: "2025",
    steps: [
      {
        icon: <StarIcon width={20} height={20} />,
        content:
          "March 11 : Won AIU International Student Research Convention Anveshan '24",
      },
    ],
  },
];
