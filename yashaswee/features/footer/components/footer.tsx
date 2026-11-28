"use client";

import React, { useEffect } from "react";

import { FOOTER_SECTIONS } from "@/features/footer";
import { AUTHOR, EDUCATOR, SITE } from "@/features/constants";
import { FooterSection } from "@/types";
import { AvatarCircles } from "@/components/magicui/avatar-circles";
import { useLocale } from "@/components/providers/locale-provider";
import { Locale } from "@/lib/enums";

import { useFooterQuery } from "../hooks/use-footer-query";
import { useFooterStore } from "../store/footer-store";

interface FooterProps {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  sections?: FooterSection[];
  description?: string;
  socialLinks?: Array<{
    icon: React.ReactElement;
    href: string;
    label: string;
  }>;
  copyright?: string;
  legalLinks?: Array<{
    name: string;
    href: string;
  }>;
}

const defaultSections: FooterSection[] = [
  {
    title: "Product",
    links: [
      { name: "Overview", href: "#" },
      { name: "Pricing", href: "#" },
      { name: "Marketplace", href: "#" },
      { name: "Features", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "#" },
      { name: "Team", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Careers", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Help", href: "#" },
      { name: "Sales", href: "#" },
      { name: "Advertise", href: "#" },
      { name: "Privacy", href: "#" },
    ],
  },
];

const defaultLegalLinks = [
  { name: "Terms and Conditions", href: "#" },
  { name: "Privacy Policy", href: "#" },
];

const avatar = [
  {
    imageUrl:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756879983/yashaswee-obbbgr_bbmtks.png",
    profileUrl: EDUCATOR.socialLinks[0].href,
  },
];

const Footer = ({
  logo = {
    url: SITE.url,
    src: EDUCATOR.image,
    alt: "logo",
    title: EDUCATOR.fullName,
  },
  sections: propSections,
  description = EDUCATOR.bio,
  copyright,
  legalLinks = defaultLegalLinks,
}: FooterProps) => {
  const { locale, content } = useLocale();
  // Use TanStack Query to fetch footer sections
  const { data: querySections, error: queryError } = useFooterQuery({
    enabled: !propSections, // Only fetch if sections not provided as props
  });

  // Get sections from Zustand store or use props/query/fallback
  const storeSections = useFooterStore((state) => state.sections);
  const dataSections =
    propSections ||
    querySections ||
    storeSections ||
    FOOTER_SECTIONS ||
    defaultSections;
  const sections =
    locale === Locale.English
      ? dataSections
      : dataSections.map((section, index) => ({
          ...section,
          title:
            index === 0 ? content.footer.explore : content.footer.professional,
        }));

  // Log query results for debugging
  useEffect(() => {
    if (querySections && querySections.length > 0) {
      console.log(
        "[OK] Footer sections loaded from Supabase:",
        querySections.length
      );
    }
    if (queryError) {
      console.error(
        "[ERROR] Error loading footer sections from database:",
        queryError
      );
    }
  }, [querySections, queryError]);

  // Update store when query data is available
  useEffect(() => {
    if (querySections && querySections.length > 0) {
      useFooterStore.getState().setSections(querySections);
    }
  }, [querySections]);
  return (
    <section className="py-8">
      <div className="container">
        <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-start lg:text-left">
          <div className="flex w-full flex-col justify-between gap-6 lg:items-start">
            {/* Logo */}
            <div className="flex items-center gap-2 lg:justify-start">
              <AvatarCircles numPeople={0} avatarUrls={avatar} />
              <h2 className="text-xl font-semibold">{logo.title}</h2>
            </div>
            <p className="text-muted-foreground lg:max-w-[70%] text-sm italic">
              {description}
            </p>
            {/* <ul className="text-muted-foreground flex items-center space-x-6">
              {socialLinks.map((social, idx) => (
                <li key={idx} className="hover:text-primary font-medium">
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="flex items-center gap-2"
                  >
                    {social.icon}
                    <span className="hidden sm:inline">{social.label}</span>
                  </a>
                </li>
              ))}
            </ul> */}
          </div>
          <div className="grid w-full gap-6 md:grid-cols-3 lg:gap-20">
            {sections.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 font-bold">{section.title}</h3>
                <ul className="text-muted-foreground space-y-3 text-sm">
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className="hover:text-primary font-medium"
                    >
                      <a href={link.href} className="flex items-center gap-2">
                        {link.icon && link.icon}
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="text-muted-foreground mt-8 flex flex-col justify-between gap-4 border-t py-8 text-xs font-medium md:flex-row md:items-center md:text-left">
          <p className="order-2 lg:order-1">
            {copyright ??
              `© ${new Date().getFullYear()} ${AUTHOR.fullName}. ${
                locale === Locale.English
                  ? "All rights reserved."
                  : content.footer.rights
              }`}
          </p>
          <ul className="order-1 flex flex-col gap-2 md:order-2 md:flex-row">
            {legalLinks.map((link, idx) => (
              <li key={idx} className="hover:text-primary">
                <a href={link.href}> {link.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export { Footer };
