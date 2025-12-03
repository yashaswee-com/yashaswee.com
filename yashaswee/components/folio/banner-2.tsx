"use client";

import {
  useConstantsQuery,
  SITE as FALLBACK_SITE,
} from "@/features/constants";
import { useConstantsStore } from "@/features/constants/store/constants-store";
import { StickyBanner } from "@/components/ui/sticky-banner";

export function BannerSticky() {
  // Fetch constants from database
  const { data: constantsData } = useConstantsQuery();
  const storeSiteConfig = useConstantsStore((state) => state.siteConfig);

  // Use query data, store data, or fallback
  const siteConfig = constantsData?.siteConfig || storeSiteConfig;
  const bannerSection =
    siteConfig?.section?.banner || FALLBACK_SITE.section.banner;

  return (
    <StickyBanner className="bg-gradient-to-b from-blue-500 to-blue-600">
      <p className="mx-0 max-w-[90%] text-white drop-shadow-md">
        {bannerSection.title}{" "}
        <a
          href={bannerSection.link?.url}
          className="transition duration-200 hover:underline font-medium"
        >
          {bannerSection.link?.text}
        </a>
      </p>
    </StickyBanner>
  );
}
