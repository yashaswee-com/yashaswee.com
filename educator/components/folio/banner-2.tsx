import { SITE } from "@/data/constants";
import { StickyBanner } from "@/components/ui/sticky-banner";

export function BannerSticky() {
  return (
    <StickyBanner className="bg-gradient-to-b from-blue-500 to-blue-600">
      <p className="mx-0 max-w-[90%] text-white drop-shadow-md">
        {SITE.section.banner.title}{" "}
        {/* <a
          href={SITE.section.banner.link?.url}
          className="transition duration-200 hover:underline font-medium"
        >
          {SITE.section.banner.link?.text}
        </a> */}
      </p>
    </StickyBanner>
  );
}
