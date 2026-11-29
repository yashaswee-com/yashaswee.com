import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeKeyboardShortcutHandler } from "@/components/theme-keyboard-shortcut-handler";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { Tracking } from "@/components/tracking";
import { ServiceWorkerRegistration } from "@/components/service-worker-registration";
import { generateMetadata as generateSiteMetadata, config } from "@/lib/config";
import { SITE } from "@/features/constants";
import { Locale } from "@/lib/enums";
import { FAQS } from "@/features/faqs";

const displayFont = localFont({
  src: [
    {
      path: "../public/fonts/TestDomaineDisplayNarrow-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/TestDomaineDisplayNarrow-RegularItalic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/TestDomaineDisplayNarrow-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/TestDomaineDisplayNarrow-MediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/TestDomaineDisplayNarrow-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/TestDomaineDisplayNarrow-SemiboldItalic.otf",
      weight: "600",
      style: "italic",
    },
    {
      path: "../public/fonts/TestDomaineDisplayNarrow-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/TestDomaineDisplayNarrow-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-test-domaine",
  display: "swap",
  preload: false,
  fallback: ["Inter", "system-ui", "sans-serif"], // Fallback to Inter
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = generateSiteMetadata({
  title: SITE.name,
  description: SITE.description,
  image: SITE.image,
  path: "/",
  locale: Locale.English,
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${config.baseURL}/#person`,
      name: config.brand.name,
      url: config.baseURL,
      image: new URL(SITE.image, config.baseURL).toString(),
      jobTitle: "Software Engineer",
      description: SITE.description,
      email: `mailto:${config.brand.email}`,
      telephone: config.brand.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Phagwara",
        addressRegion: "Punjab",
        addressCountry: "IN",
      },
      homeLocation: {
        "@type": "Place",
        name: "Phagwara, Punjab, India",
      },
      sameAs: [config.brand.linkedin, config.brand.github, config.brand.medium],
      knowsAbout: [
        "Software Engineering",
        "Full-Stack Development",
        "Cloud Architecture",
        "Artificial Intelligence",
        "Accessible Web Applications",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${config.baseURL}/#website`,
      url: config.baseURL,
      name: config.brand.name,
      description: SITE.description,
      inLanguage: [Locale.English, Locale.Hindi, Locale.Spanish],
      publisher: { "@id": `${config.baseURL}/#person` },
    },
    {
      "@type": "FAQPage",
      "@id": `${config.baseURL}/#faq`,
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = Locale.English;

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/app-icon.svg" type="image/svg+xml" />
        {/* DNS prefetch for externally hosted media. */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://avatars.githubusercontent.com" />
        <link rel="preconnect" href="https://lh3.googleusercontent.com" />
        <link rel="dns-prefetch" href="//deifkwefumgah.cloudfront.net" />
        {/* Critical CSS inline */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              :root {
                --radius: 0.65rem;
                --background: oklch(1 0 0);
                --foreground: oklch(0.141 0.005 285.823);
                --primary: oklch(0.623 0.214 259.815);
                --primary-foreground: oklch(0.97 0.014 254.604);
                --font-sans: var(--font-test-domaine), var(--font-inter), system-ui, sans-serif;
              }
              .dark {
                --background: oklch(0.141 0.005 285.823);
                --foreground: oklch(0.985 0 0);
                --primary: oklch(0.75 0.15 260);
                --primary-foreground: oklch(0.2 0.03 260);
              }
              * { border-color: var(--border); outline-color: var(--ring); }
              body { 
                background-color: var(--background); 
                color: var(--foreground); 
                font-family: var(--font-test-domaine), var(--font-inter), system-ui, sans-serif;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
              }
              .antialiased { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData)
              .replaceAll("<", "\\u003c")
              .replaceAll(">", "\\u003e"),
          }}
        />
      </head>
      <body
        className={`${displayFont.variable} ${bodyFont.variable} antialiased`}
      >
        <ServiceWorkerRegistration />
        <Tracking
          enabled={config.isProductionDeployment}
          gtmId={config.analytics.googleTagManager}
          metaPixelId={config.analytics.metaPixel}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme={config.theme.defaultTheme}
          enableSystem={config.theme.enableSystem}
          disableTransitionOnChange={config.theme.disableTransitionOnChange}
        >
          <QueryProvider>
            <SmoothScrollProvider>
              <ThemeKeyboardShortcutHandler />
              {children}
              <Toaster position="top-right" richColors />
            </SmoothScrollProvider>
          </QueryProvider>
        </ThemeProvider>
        {process.env.NEXT_PUBLIC_VERCEL_ANALYTICS_ENABLED === "true" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
