import { TextHoverEffect } from "../aceternity/text-hover-effect";

export default function FooterText({ text }: { text: string }) {
  return (
    <div className="flex items-center justify-center">
      <TextHoverEffect text={text} />
    </div>
  );
}
