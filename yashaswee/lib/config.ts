import { Metadata } from "next";

import { Locale } from "./enums";
import {
  DEFAULT_LOCALE,
  LOCALE_LABELS,
  OPEN_GRAPH_LOCALES,
} from "./i18n/config";

export const brand = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Yashaswee Kesharwani",
  title:
    process.env.NEXT_PUBLIC_SITE_TITLE ||
    "Yashaswee Kesharwani — Software Engineer",
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
    "Software engineer portfolio featuring production projects, engineering achievements, research, and technical leadership.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "career.yashaswee@gmail.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+916387408210",
  github:
    process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/sde-yashaswee",
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "sde-yashaswee",
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    "https://www.linkedin.com/in/yashaswee/",
  medium: process.env.NEXT_PUBLIC_MEDIUM_URL || "https://medium.com/@yashaswee",
  twitterHandle: process.env.NEXT_PUBLIC_TWITTER_HANDLE || "@yashaswee",
  resumePath:
    process.env.NEXT_PUBLIC_RESUME_PATH || "/Yashaswee_Kesharwani_CV.pdf",
} as const;

export const baseURL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://yashaswee.com";

export const isProductionDeployment =
  process.env.NODE_ENV === "production" &&
  !["development", "preview"].includes(process.env.VERCEL_ENV ?? "");

// Route configuration
export const routes = {
  "/": true,
  "/en": true,
  "/hi": true,
  "/es": true,
  "/about": true,
  "/contact": true,
  "/admin": true,
} as const;

// Protected routes configuration
// Set password in the .env file as PAGE_ACCESS_PASSWORD
export const protectedRoutes = {
  "/admin": true,
  // Add more protected routes here
  // Example: "/dashboard": true,
} as const;

// Display configuration
export const display = {
  location: true,
  time: true,
  themeSwitcher: true,
  scrollProgress: true,
  smoothCursor: true,
} as const;

// Theme configuration
export const theme = {
  defaultTheme: "system" as const,
  enableSystem: true,
  disableTransitionOnChange: true,
} as const;

// Performance configuration
export const performance = {
  enableTurbopack: true,
  imageOptimization: {
    qualities: [25, 50, 75, 85, 90, 95, 100],
    formats: ["image/webp", "image/avif"],
  },
} as const;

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

// Social sharing configuration
export const socialSharing = {
  display: true,
  platforms: {
    linkedin: true,
    twitter: true,
    facebook: false,
    whatsapp: true,
    email: true,
    copyLink: true,
  },
} as const;

// Analytics configuration
export const analytics = {
  googleTagManager: process.env.NEXT_PUBLIC_GTM_ID || "",
  metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
} as const;

export const calendar = {
  bookingUrl: process.env.NEXT_PUBLIC_CALCOM_URL || "https://cal.com/yashaswee",
} as const;

// Content configuration
export const content = {
  enableRSS: true,
  enableSitemap: true,
  enableRobots: true,
  enableOGImages: true,
} as const;

// Text length configuration for UI components
export const textLengths = {
  // Short text (titles, labels)
  short: 50,
  // Medium text (descriptions, summaries)
  medium: 150,
  // Long text (content, detailed descriptions)
  long: 300,
  // Extra long text (full content, detailed explanations)
  extraLong: 500,
  // Card descriptions
  cardDescription: 120,
  // Testimonial content
  testimonial: 500,
  // Project descriptions
  projectDescription: 200,
  // Achievement descriptions
  achievementDescription: 180,
  // FAQ answers
  faqAnswer: 500,
  // Timeline content
  timelineContent: 100,
  // Accordion content
  accordionContent: 400,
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
