import { Highlights as HighlightsFeature } from "@/features/highlights";

interface HighlightsProps {
  title?: string;
  description?: string;
}

const Highlights = (props: HighlightsProps) => {
  return <HighlightsFeature {...props} />;
};

export { Highlights };
