import { TextHoverEffect } from "../aceternity/text-hover-effect";

export default function FooterText({ text }: { text: string }) {
  return (
    <div className="flex items-center justify-center h-32">
      <div className="scale-50">
        <TextHoverEffect text={text} />
      </div>
    </div>
  );
}
