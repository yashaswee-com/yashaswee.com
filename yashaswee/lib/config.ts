import { Metadata } from "next";

import { Locale } from "./enums";
import {
  DEFAULT_LOCALE,
  LOCALE_LABELS,
  OPEN_GRAPH_LOCALES,
} from "./i18n/config";
import { baseURL, brand } from "./config/brand";
import {
  analytics,
  content,
  display,
  isProductionDeployment,
  performance,
  protectedRoutes,
  routes,
  theme,
} from "./config/runtime";
import { socialSharing, textLengths } from "./config/ui";

export {
  analytics,
  baseURL,
  brand,
  content,
  display,
  isProductionDeployment,
  performance,
  protectedRoutes,
  routes,
  socialSharing,
  textLengths,
  theme,
};

// SEO configuration
export const seo = {
  defaultTitle: brand.title,
  defaultDescription: brand.description,
  keywords: [
    "Yashaswee Kesharwani",
    "Software Engineer",
    "Portfolio",
    "Computer Science",
    "LPU",
    "Data First Marketing",
    "AI",
    "Machine Learning",
    "Web Development",
  ] as string[],
  openGraph: {
    type: "website",
    locale: OPEN_GRAPH_LOCALES[DEFAULT_LOCALE],
    siteName: brand.title,
  },
  twitter: {
    card: "summary_large_image",
    creator: brand.twitterHandle,
  },
} as const;

export const calendar = {
  bookingUrl: process.env.NEXT_PUBLIC_CALCOM_URL || "https://cal.com/yashaswee",
} as const;

// Utility function to generate metadata
export function generateMetadata({
  title,
  description,
  image,
  path = "/",
  locale = DEFAULT_LOCALE,
}: {
  title: string;
  description: string;
  image?: string;
  path?: string;
  locale?: Locale;
}): Metadata {
  const fullTitle =
    title === seo.defaultTitle || title.startsWith(seo.defaultTitle)
      ? title
      : `${title} | ${seo.defaultTitle}`;
  const ogImage =
    image ||
    `/api/og/generate?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`;
  const canonicalPath =
    path === "/" && locale !== Locale.English ? `/${locale}` : path;
  const languages = Object.fromEntries(
    Object.values(Locale).map((supportedLocale) => [
      supportedLocale,
      new URL(
        supportedLocale === Locale.English ? "/" : `/${supportedLocale}`,
        baseURL
      ).toString(),
    ])
  );
  languages["x-default"] = new URL("/", baseURL).toString();

  return {
    metadataBase: new URL(baseURL),
    title: fullTitle,
    description,
    keywords: seo.keywords,
    authors: [{ name: brand.name }],
    creator: brand.name,
    publisher: brand.name,
    robots: {
      index: isProductionDeployment,
      follow: isProductionDeployment,
      googleBot: {
        index: isProductionDeployment,
        follow: isProductionDeployment,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: seo.openGraph.type,
      locale: OPEN_GRAPH_LOCALES[locale],
      alternateLocale: Object.values(Locale)
        .filter((item) => item !== locale)
        .map((item) => OPEN_GRAPH_LOCALES[item]),
      url: new URL(canonicalPath, baseURL).toString(),
      siteName: seo.openGraph.siteName,
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: seo.twitter.card,
      creator: seo.twitter.creator,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    alternates: {
      canonical: new URL(canonicalPath, baseURL).toString(),
      languages,
    },
    other: {
      "content-language": locale,
      "x-language-name": LOCALE_LABELS[locale],
    },
  };
}

// Export all configuration
export const config = {
  brand,
  baseURL,
  routes,
  protectedRoutes,
  display,
  theme,
  performance,
  seo,
  isProductionDeployment,
  socialSharing,
  analytics,
  content,
  textLengths,
} as const;

export type Config = typeof config;
