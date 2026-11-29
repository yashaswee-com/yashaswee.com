import { Suspense } from "react";

import { Locale } from "@/lib/enums";
import type { PortfolioSnapshot } from "@/lib/content/portfolio-snapshot";
import { LocaleProvider } from "@/components/providers/locale-provider";
import { PortfolioContentProvider } from "@/components/providers/portfolio-content-provider";
import ErrorBoundary from "@/components/error-boundary";
import { Footer, Navbar } from "@/components/folio";
import { Loading } from "@/components/ui/loading";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import FooterText from "@/components/folio/footer-text";
import { BannerSticky } from "@/components/folio/banner-2";
import { CommandPalette } from "@/components/command-palette";
import { GradualBlur } from "@/components/ui/gradual-blur";
import {
  renderedPortfolioSections,
  standaloneSections,
} from "@/lib/portfolio/section-registry";

function HomeContent() {
  return (
    <div className="bg-background">
      <ScrollProgress />
      <BannerSticky />
      <Navbar />
      <GradualBlur
        target="page"
        position="top"
        height="7rem"
        strength={1.8}
        layers={10}
        curve="ease-out"
        tint="var(--background)"
        autoHide
        zIndex={40}
      />
      <main>
        {renderedPortfolioSections
          .slice(0, 1)
          .map(({ Component, ...section }) => (
            <section
              key={section.id}
              id={section.id}
              aria-label={section.title}
            >
              <Component />
            </section>
          ))}
        <standaloneSections.logos />
        {renderedPortfolioSections.slice(1).map(({ Component, ...section }) => (
          <div
            key={section.id}
            id={section.id}
            className={
              section.id === "statistics"
                ? "my-12 bg-muted py-16 pb-24"
                : section.id === "cta"
                  ? "bg-muted py-16 pb-32"
                  : undefined
            }
          >
            <Component />
          </div>
        ))}
      </main>
      <Footer />
      <FooterText text="YASH" />
      <GradualBlur
        target="page"
        position="bottom"
        height="7rem"
        strength={1.6}
        layers={10}
        tint="var(--background)"
        autoHide
        zIndex={40}
      />
      <CommandPalette />
      <ScrollToTop />
    </div>
  );
}

export function PortfolioHome({
  locale = Locale.English,
  snapshot,
}: {
  locale?: Locale;
  snapshot?: PortfolioSnapshot;
}) {
  return (
    <PortfolioContentProvider snapshot={snapshot}>
      <LocaleProvider locale={locale}>
        <ErrorBoundary>
          <Suspense
            fallback={
              <div className="flex min-h-screen items-center justify-center">
                <Loading text="Loading portfolio..." />
              </div>
            }
          >
            <HomeContent />
          </Suspense>
        </ErrorBoundary>
      </LocaleProvider>
    </PortfolioContentProvider>
  );
}
