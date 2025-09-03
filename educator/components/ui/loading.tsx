import { MorphingText } from "../magicui/morphing-text";

const texts = ["Research", "Innovation", "Robotics"];

export function Loading({}) {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center">
      <div className="text-center">
        <MorphingText texts={texts} className="text-6xl font-bold text-white" />
      </div>
    </div>
  );
}
