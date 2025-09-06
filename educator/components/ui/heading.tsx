import React from "react";

import { TextAnimate } from "../magicui/text-animate";

interface HeadingWithIconProps {
  icon: React.ReactElement;
  children: string;
  className?: string;
  iconClassName?: string;
  animation?: "blurInUp" | "fadeIn" | "slideUp";
  by?: "character" | "word" | "line";
  once?: boolean;
}

const HeadingWithIcon: React.FC<HeadingWithIconProps> = ({
  icon,
  children,
  className = "text-2xl font-bold md:text-4xl",
  iconClassName = "mr-3 h-6 w-6 md:h-8 md:w-8",
  animation = "blurInUp",
  by = "character",
  once = true,
}) => {
  return (
    <div className="flex items-center" style={{ alignItems: "baseline" }}>
      <div className={iconClassName}>
        {React.cloneElement(icon, {
          className: "h-full w-full",
        } as React.HTMLAttributes<HTMLElement>)}
      </div>
      <TextAnimate
        animation={animation}
        by={by}
        once={once}
        className={className}
      >
        {children}
      </TextAnimate>
    </div>
  );
};

export { HeadingWithIcon };
