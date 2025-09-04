import { TextHoverEffect } from "../aceternity/text-hover-effect";

export default function FooterText({ text }: { text: string }) {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="scale-200">
        <TextHoverEffect text={text} />
      </div>
    </div>
  );
}
