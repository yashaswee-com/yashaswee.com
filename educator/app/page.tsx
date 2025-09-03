import { Suspense } from "react";

import {
  // Navbar,
  // Logos,
  // About,
  // MediaPress,
  // MentorshipImpact,
  // Community,
  Cta,
  Footer,
  // Gallery,
  // IndustrialPartnerships,
  // FeaturedProjects,
  // Statistics,
  // FeaturedPatents,
  // Faq,
  // Testimonial,
  // Projects,
  // Publications,
  // StudentOutreach,
  // FeaturedPublication,
  // FeaturedAchievements,
  Contact,
} from "@/components/folio";
import { Loading } from "@/components/ui/loading";
// import { ArcTimelineDemo } from "@/components/folio/arc-timeline";
// import { CarouselHero } from "@/components/folio/carousel-hero";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import FooterText from "@/components/folio/footer-text";
import { BannerSticky } from "@/components/folio/banner-2";
import { EDUCATOR } from "@/data/constants";

function HomeContent() {
  return (
    <div className="bg-background">
      <ScrollProgress />
      <BannerSticky />
      {/* <Navbar /> */}
      {/* <CarouselHero /> */}
      {/* <ArcTimelineDemo /> */}
      {/* <Logos /> */}
      {/* <About /> */}
      <div className="py-16 pb-24 my-12 bg-muted">{/* <Statistics /> */}</div>
      {/* <Timeline /> */}
      {/* <FeaturedProjects /> */}
      {/* <Projects /> */}
      {/* <FeaturedAchievements /> */}
      {/* <Achievements /> */}
      {/* <FeaturedPublication /> */}
      {/* <Publications /> */}
      {/* <FeaturedPatents /> */}
      {/* <Patents /> */}
      {/* <MentorshipImpact /> */}
      {/* <MediaPress /> */}
      {/* <Gallery /> */}
      {/* <IndustrialPartnerships />  */}
      {/* <StudentOutreach /> */}
      {/* <Testimonial /> */}
      {/* <Faq /> */}
      <div className="py-16 pb-32 bg-muted">
        <Cta />
      </div>
      {/* <Community /> */}
      <Contact />
      <Footer />
      <SmoothCursor />
      <FooterText text={EDUCATOR.firstName} />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<Loading />}>
      <HomeContent />
    </Suspense>
  );
}
