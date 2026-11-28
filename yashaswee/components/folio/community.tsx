"use client";

import { ArrowUpRight } from "lucide-react";

import {
  useConstantsQuery,
  SITE as FALLBACK_SITE,
  EDUCATOR as FALLBACK_EDUCATOR,
} from "@/features/constants";
import { convertSocialLinksToIcons } from "@/lib/platform-icons";
import { useConstantsStore } from "@/features/constants/store/constants-store";
import { ContentState } from "@/components/ui/content-state";
import { DataState } from "@/lib/enums";

import { LinkPreview } from "../aceternity/link-preview";
import { HeadingWithIcon } from "../ui/heading";

interface CommunityProps {
  socialLinks?: Array<{
    icon: React.ReactElement;
    href: string;
    label: string;
    description: string;
  }>;
  title?: string;
  description?: string;
}

const Community = (props: CommunityProps) => {
  // Fetch constants from database
  const {
    data: constantsData,
    isLoading,
    error,
    refetch,
  } = useConstantsQuery();
  const storePerson = useConstantsStore((state) => state.person);
  const storeSiteConfig = useConstantsStore((state) => state.siteConfig);

  // Use query data, store data, or fallback
  const person = constantsData?.person || storePerson;
  const siteConfig = constantsData?.siteConfig || storeSiteConfig;

  // Convert PersonFromDB socialLinks to Person socialLinks with icons
  const dbSocialLinks = person
    ? convertSocialLinksToIcons(person.socialLinks)
    : [];

  // Use props, database data, or fallback
  const socialLinks =
    props.socialLinks ||
    (dbSocialLinks.length > 0 ? dbSocialLinks : FALLBACK_EDUCATOR.socialLinks);

  const title =
    props.title ||
    siteConfig?.section?.community?.title ||
    FALLBACK_SITE.section.community.title;

  const description =
    props.description ||
    siteConfig?.section?.community?.description ||
    FALLBACK_SITE.section.community.description;

  const icon =
    siteConfig?.section?.community?.icon ||
    FALLBACK_SITE.section.community.icon;

  if (socialLinks.length === 0) {
    return (
      <section className="py-8">
        <div className="container">
          <ContentState
            state={
              error
                ? DataState.Error
                : isLoading
                  ? DataState.Loading
                  : DataState.Empty
            }
            section="community links"
            onRetry={error ? () => void refetch() : undefined}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="container">
        <HeadingWithIcon
          icon={icon}
          className="mb-5 text-2xl font-semibold md:text-3xl"
        >
          {title}
        </HeadingWithIcon>
        <p className="font-medium text-muted-foreground md:text-xl italic">
          {description}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {socialLinks.map((link, index) => (
            <div
              key={index}
              className="group rounded-md border border-border p-6"
            >
              <div className="flex items-center justify-between gap-4">
                {link.icon}
                <ArrowUpRight className="size-4 -translate-x-2 translate-y-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
              </div>
              <div className="mt-4">
                <h3 className="mb-1 font-semibold">
                  <LinkPreview
                    url={link.href}
                    className="mb-1 font-semibold text-primary"
                  >
                    {link.label}
                  </LinkPreview>{" "}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {link.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Community };
