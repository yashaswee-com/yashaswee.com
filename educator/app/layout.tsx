import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";
import "devicon/devicon.min.css";
import { ThemeProvider } from "@/components/theme-provider";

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

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Yashaswee Kesharwani",
  description: "Yashaswee's Portfolio - made with ❤️ by Yashaswee Kesharwani",
};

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
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
