"use client";

import { X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { SITE } from "@/features/constants";

import { TextAnimate } from "../magicui/text-animate";

interface BannerProps {
  title?: string;
  description?: string;
  linkText?: string;
  linkUrl?: string;
  defaultVisible?: boolean;
}

const Banner = ({
  title = SITE.section.banner.title,
  description = SITE.section.banner.description,
  linkText = SITE.section.banner.link?.text,
  linkUrl = SITE.section.banner.link?.url,
  defaultVisible = true,
}: BannerProps) => {
  const [isVisible, setIsVisible] = useState(defaultVisible);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <section className="bg-muted w-full px-4 py-3">
      <div className="container">
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <span className="text-sm">
              <span className="font-medium">
                <TextAnimate animation="blurInUp" by="character" once>
                  {title}
                </TextAnimate>
              </span>{" "}
              <span className="text-muted-foreground">
                {description}{" "}
                <a
                  href={linkUrl}
                  className="hover:text-foreground underline underline-offset-2"
                  target="_blank"
                >
                  {linkText}
                </a>
                .
              </span>
            </span>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="-mr-2 h-8 w-8 flex-none"
            onClick={handleClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export { Banner };
