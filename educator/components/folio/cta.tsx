import { Check } from "lucide-react";
import { FaDownload } from "react-icons/fa";

import { CTA } from "@/data/cta";

import { TextAnimate } from "../magicui/text-animate";
import { RainbowButton } from "../magicui/rainbow-button";

interface CtaProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  buttonIcon?: React.ReactNode;
  items?: string[];
}

const defaultItems = [
  "Easy Integration",
  "24/7 Support",
  "Customizable Design",
  "Scalable Performance",
  "Hundreds of Blocks",
];

const Cta = ({
  title = CTA.title,
  description = CTA.description,
  buttonText = CTA.buttonText,
  buttonUrl = CTA.buttonUrl,
  buttonIcon = CTA.buttonIcon || <FaDownload className="size-4" />,
  items = CTA.items || defaultItems,
}: CtaProps) => {
  return (
    <section className="py-8">
      <div className="container mx-auto">
        <div className="flex justify-center">
          <div className="max-w-5xl">
            <div className="flex flex-col items-start justify-between gap-8 rounded-lg bg-muted px-6 py-10 md:flex-row lg:px-20 lg:py-16">
              <div className="md:w-1/2">
                <h4 className="mb-1 text-2xl font-bold md:text-3xl">
                  <TextAnimate animation="blurInUp" by="character" once>
                    {typeof title === "string" ? title : ""}
                  </TextAnimate>
                </h4>
                <p className="text-muted-foreground italic">{description}</p>
                <RainbowButton
                  className="mt-6 text-foreground dark:text-foreground"
                  asChild
                >
                  <a href={buttonUrl} target="_blank">
                    {buttonText} {buttonIcon}
                  </a>
                </RainbowButton>
              </div>
              <div className="md:w-1/3">
                <ul className="flex flex-col space-y-2 text-sm font-medium">
                  {items.map((item, idx) => (
                    <li className="flex items-center" key={idx}>
                      <Check className="mr-4 size-4 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Cta };
