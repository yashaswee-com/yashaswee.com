import { Suspense } from "react";

import { generateMetadata } from "@/lib/config";
import { SITE } from "@/data/constants";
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
  About,
  Navbar,
  FeaturedProjects,
  Projects,
  FeaturedAchievements,
  Education,
  PositionOfResponsibilities,
  Certifications,
  Highlights,
  // FeaturedHighlight,
  Timeline,
} from "@/components/folio";
import { Loading } from "@/components/ui/loading";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import FooterText from "@/components/folio/footer-text";
import { BannerSticky } from "@/components/folio/banner-2";
import { EDUCATOR } from "@/data/constants";
import { ARCTimeline } from "@/components/folio/arc-timeline";
import { CarouselHero } from "@/components/folio/carousel-hero";

export const metadata = generateMetadata({
  title: SITE.name,
  description: SITE.description,
  image: SITE.image,
  path: "/",
});

function HomeContent() {
  return (
    <div className="bg-background">
      <ScrollProgress />
      <BannerSticky />
      <Navbar />
      <CarouselHero />
      <ARCTimeline />
      <Logos />
      <About />
      <div className="py-16 pb-24 my-12 bg-muted">
        <Statistics />
      </div>
      <Timeline />
      <FeaturedProjects />
      <Projects />
      <FeaturedAchievements />
      {/* <FeaturedHighlight /> */}
      <Highlights />
      <Technology />
      <PositionOfResponsibilities />
      <MediaPress />
      <Gallery />
      <Education />
      <Certifications />
      <Testimonial />
      <Faq />
      <div className="py-16 pb-32 bg-muted">
        <Cta />
      </div>
      <Community />
      <Contact />
      <Footer />
      <SmoothCursor />
      <FooterText text={EDUCATOR.firstName} />
    </div>
  );
}

export default function Home() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading />}>
        <HomeContent />
      </Suspense>
    </ErrorBoundary>
  );
}
