"use client";

import { X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  useConstantsQuery,
  SITE as FALLBACK_SITE,
} from "@/features/constants";
import { useConstantsStore } from "@/features/constants/store/constants-store";

import { TextAnimate } from "../magicui/text-animate";

interface BannerProps {
  title?: string;
  description?: string;
  linkText?: string;
  linkUrl?: string;
  defaultVisible?: boolean;
}

const Banner = (props: BannerProps) => {
  // Fetch constants from database
  const { data: constantsData } = useConstantsQuery();
  const storeSiteConfig = useConstantsStore((state) => state.siteConfig);

  // Use query data, store data, or fallback
  const siteConfig = constantsData?.siteConfig || storeSiteConfig;
  const bannerSection =
    siteConfig?.section?.banner || FALLBACK_SITE.section.banner;

  const title =
    props.title || bannerSection.title || FALLBACK_SITE.section.banner.title;
  const description =
    props.description ||
    bannerSection.description ||
    FALLBACK_SITE.section.banner.description;
  const linkText =
    props.linkText ||
    bannerSection.link?.text ||
    FALLBACK_SITE.section.banner.link?.text;
  const linkUrl =
    props.linkUrl ||
    bannerSection.link?.url ||
    FALLBACK_SITE.section.banner.link?.url;
  const defaultVisible = props.defaultVisible ?? true;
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
