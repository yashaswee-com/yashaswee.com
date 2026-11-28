import { Suspense } from "react";

import { Locale } from "@/lib/enums";
import { LocaleProvider } from "@/components/providers/locale-provider";
import ErrorBoundary from "@/components/error-boundary";
import {
  Community,
  Technology,
  Cta,
  Footer,
  Gallery,
  Contact,
  Faq,
  Testimonial,
  MediaPress,
  Statistics,
  Logos,
  Badges,
  About,
  Navbar,
  FeaturedProjects,
  Projects,
  FeaturedAchievements,
  Education,
  PositionOfResponsibilities,
  Certifications,
  Highlights,
  Timeline,
} from "@/components/folio";
import { Loading } from "@/components/ui/loading";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import FooterText from "@/components/folio/footer-text";
import { BannerSticky } from "@/components/folio/banner-2";
import { CommandPalette } from "@/components/command-palette";
import { CarouselHero } from "@/features/hero";

function HomeContent() {
  return (
    <div className="bg-background">
      <ScrollProgress />
      <BannerSticky />
      <Navbar />
      <main>
        <section id="hero" aria-label="Introduction">
          <CarouselHero />
        </section>
        <Logos />
        <section id="about" aria-label="About">
          <About />
        </section>
        <div id="statistics" className="my-12 bg-muted py-16 pb-24">
          <Statistics />
        </div>
        <div id="featured-projects">
          <FeaturedProjects />
        </div>
        <div id="projects">
          <Projects />
        </div>
        <div id="testimonial">
          <Testimonial />
        </div>
        <div id="achievements">
          <FeaturedAchievements />
        </div>
        <div id="highlights">
          <Highlights />
        </div>
        <div id="technology">
          <Technology />
        </div>
        <div id="timeline">
          <Timeline />
        </div>
        <div id="position-of-responsibilities">
          <PositionOfResponsibilities />
        </div>
        <div id="badges">
          <Badges />
        </div>
        <div id="media-press">
          <MediaPress />
        </div>
        <div id="gallery">
          <Gallery />
        </div>
        <div id="education">
          <Education />
        </div>
        <div id="certifications">
          <Certifications />
        </div>
        <div id="faq">
          <Faq />
        </div>
        <div id="cta" className="bg-muted py-16 pb-32">
          <Cta />
        </div>
        <div id="community">
          <Community />
        </div>
        <div id="contact">
          <Contact />
        </div>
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
