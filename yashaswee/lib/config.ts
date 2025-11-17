import { Metadata } from "next";

// Base URL configuration
export const baseURL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://yashaswee.classing.in";

// Route configuration
export const routes = {
  "/": true,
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
  defaultTitle: "Yashaswee Kesharwani - Portfolio",
  defaultDescription:
    "Yashaswee Kesharwani's Portfolio - Software Engineer, Entrepreneur, and Innovator",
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
    locale: "en_US",
    siteName: "Yashaswee Kesharwani Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@yashaswee",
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
  googleAnalytics: process.env.NEXT_PUBLIC_GA_ID || "",
  googleTagManager: process.env.NEXT_PUBLIC_GTM_ID || "",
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
}: {
  title: string;
  description: string;
  image?: string;
  path?: string;
}): Metadata {
  const fullTitle =
    title === seo.defaultTitle ? title : `${title} | ${seo.defaultTitle}`;
  const ogImage =
    image ||
    `/api/og/generate?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`;

  return {
    metadataBase: new URL(baseURL),
    title: fullTitle,
    description,
    keywords: seo.keywords,
    authors: [{ name: "Yashaswee Kesharwani" }],
    creator: "Yashaswee Kesharwani",
    publisher: "Yashaswee Kesharwani",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: seo.openGraph.type,
      locale: seo.openGraph.locale,
      url: `${baseURL}${path}`,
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
      canonical: `${baseURL}${path}`,
    },
  };
}

// Export all configuration
export const config = {
  baseURL,
  routes,
  protectedRoutes,
  display,
  theme,
  performance,
  seo,
  socialSharing,
  analytics,
  content,
  textLengths,
} as const;

export type Config = typeof config;
