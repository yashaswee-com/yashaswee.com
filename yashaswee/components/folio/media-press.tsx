import { MediaPress as MediaPressFeature } from "@/features/media-press";
import type { MediaPressProps as MediaPressFeatureProps } from "@/features/media-press";

interface MediaPressProps {
  heading?: string;
  description?: string;
  posts?: MediaPressFeatureProps["posts"];
}

//TODO: add only paper cut links only of newspaper
const MediaPress = (props: MediaPressProps) => {
  return <MediaPressFeature {...props} />;
};

export { MediaPress };
