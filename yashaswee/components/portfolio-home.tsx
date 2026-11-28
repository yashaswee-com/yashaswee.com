import { Suspense } from "react";

import { Locale } from "@/lib/enums";
import { LocaleProvider } from "@/components/providers/locale-provider";
import ErrorBoundary from "@/components/error-boundary";
import { Footer, Logos, Navbar } from "@/components/folio";
import { Loading } from "@/components/ui/loading";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import FooterText from "@/components/folio/footer-text";
import { BannerSticky } from "@/components/folio/banner-2";
import { CommandPalette } from "@/components/command-palette";
import { portfolioSections } from "@/lib/portfolio/section-registry";

function HomeContent() {
  return (
    <div className="bg-background">
      <ScrollProgress />
      <BannerSticky />
      <Navbar />
      <main>
        {portfolioSections.slice(0, 1).map((section) => (
          <section key={section.id} id={section.id} aria-label={section.title}>
            {section.render()}
          </section>
        ))}
        <Logos />
        {portfolioSections.slice(1).map((section) => (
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
            {section.render()}
          </div>
        ))}
      </main>
      <Footer />
      <FooterText text="YASH" />
      <CommandPalette />
      <ScrollToTop />
    </div>
  );
}

export function PortfolioHome({
  locale = Locale.English,
}: {
  locale?: Locale;
}) {
  return (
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
  );
}
