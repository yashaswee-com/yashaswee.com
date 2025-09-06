import type { Metadata } from "next";
import localFont from "next/font/local";
import { Toaster } from "sonner";

import "./globals.css";
import "devicon/devicon.min.css";

import { ThemeProvider } from "@/components/theme-provider";
import { RouteGuard } from "@/components/route-guard";
import { ThemeKeyboardShortcutHandler } from "@/components/theme-keyboard-shortcut-handler";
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
      <body className={`${TestDomaineDisplayNarrow.variable} antialiased`}>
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
