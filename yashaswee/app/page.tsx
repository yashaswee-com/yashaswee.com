import { Suspense } from "react";

import { generateMetadata as generateMetadataConfig } from "@/lib/config";
import {
  fetchConstantsServer,
  SITE as FALLBACK_SITE,
} from "@/features/constants";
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
// import { SmoothCursor } from "@/components/ui/smooth-cursor";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import FooterText from "@/components/folio/footer-text";
import { BannerSticky } from "@/components/folio/banner-2";
import { CarouselHero } from "@/components/folio/carousel-hero";
import { CommandPalette } from "@/components/command-palette";

export async function generateMetadata() {
  // Fetch constants from database (server-side)
  const { siteConfig } = await fetchConstantsServer();

  const site = siteConfig || FALLBACK_SITE;

  return generateMetadataConfig({
    title: site.name,
    description: site.description,
    image: site.image,
    path: "/",
  });
}

function HomeContent() {
  return (
    <>
      <div className="bg-background">
        <ScrollProgress />
        <BannerSticky />
        <Navbar />

        <div id="hero">
          <CarouselHero />
        </div>
        <Logos />
        <div id="about">
          <About />
        </div>
        <div id="statistics" className="py-16 pb-24 my-12 bg-muted">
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
        <div id="featured-achievements">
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
        <div id="cta" className="py-16 pb-32 bg-muted">
          <Cta />
        </div>
        <div id="community">
          <Community />
        </div>
        <div id="contact">
          <Contact />
        </div>
        <Footer />
        <FooterText text={"YASH"} />
        {/* <SmoothCursor /> */}
        <CommandPalette />
      </div>
    </>
  );
}

export default function Home() {
  return (
    <>
      <ErrorBoundary>
        <Suspense fallback={<Loading />}>
          <HomeContent />
        </Suspense>
      </ErrorBoundary>
      <ScrollToTop />
    </>
  );
}
