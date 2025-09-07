import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";

import "./globals.css";
import "devicon/devicon.min.css";

import { ThemeProvider } from "@/components/theme-provider";
import { RouteGuard } from "@/components/route-guard";
import { ThemeKeyboardShortcutHandler } from "@/components/theme-keyboard-shortcut-handler";
import { FontLoader } from "@/components/font-loader";
// import { AudioProvider } from "@/components/audio-provider";
import { generateMetadata as generateSiteMetadata, config } from "@/lib/config";
import { SITE } from "@/data/constants";

const TestDomaineDisplayNarrow = localFont({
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
    {
      path: "../public/fonts/TestDomaineDisplayNarrow-Extrabold.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/TestDomaineDisplayNarrow-ExtraboldItalic.otf",
      weight: "800",
      style: "italic",
    },
    {
      path: "../public/fonts/TestDomaineDisplayNarrow-Black.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../public/fonts/TestDomaineDisplayNarrow-BlackItalic.otf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-test-domaine",
  display: "swap",
  preload: true, // Preload the local font
  fallback: ["Inter", "system-ui", "sans-serif"], // Fallback to Inter
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = generateSiteMetadata({
  title: SITE.name,
  description: SITE.description,
  image: SITE.image,
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preload critical resources */}
        <link
          rel="preload"
          href="/fonts/TestDomaineDisplayNarrow-Regular.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/TestDomaineDisplayNarrow-Medium.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/TestDomaineDisplayNarrow-Semibold.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/TestDomaineDisplayNarrow-Bold.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />

        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//res.cloudinary.com" />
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
                --primary: oklch(0.546 0.245 262.881);
                --primary-foreground: oklch(0.379 0.146 265.522);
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
      </head>
      <body
        className={`${TestDomaineDisplayNarrow.variable} ${inter.variable} antialiased`}
      >
        <FontLoader />
        <ThemeProvider
          attribute="class"
          defaultTheme={config.theme.defaultTheme}
          enableSystem={config.theme.enableSystem}
          disableTransitionOnChange={config.theme.disableTransitionOnChange}
        >
          <ThemeKeyboardShortcutHandler />
          <RouteGuard>{children}</RouteGuard>
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
