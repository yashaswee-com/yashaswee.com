import { PROFILE, SITE } from "@/features/constants/data/constants";

import { ACHIEVEMENTS } from "@/features/achievements/data/achievements";
import { AUDIO_SOUNDS } from "@/features/audio/data/audio";
import { BADGES } from "@/features/badges/data/badges";
import { CERTIFICATIONS } from "@/features/certifications/data/certifications";
import { CTA } from "@/features/cta/data/cta";
import { EDUCATION } from "@/features/education/data/education";
import { FAQS } from "@/features/faqs/data/faq";
import { FOOTER_SECTIONS } from "@/features/footer/data/footer";
import { GALLERY_ITEMS } from "@/features/gallery/data/gallery";
import { HERO_ITEMS } from "@/features/hero/data/hero";
import { HIGHLIGHTS } from "@/features/highlights/data/highlights";
import { LOGOS } from "@/features/logos/data/logos";
import { MEDIA_PRESS } from "@/features/media-press/data/media-press";
import { POSITIONS_OF_RESPONSIBILITY } from "@/features/position-of-responsibility/data/position-of-responsibility";
import { PROJECTS } from "@/features/projects/data/project";
import { STATISTICS } from "@/features/statistics/data/statistics";
import { TECHNOLOGIES } from "@/features/technology/data/technology";
import { TESTIMONIALS } from "@/features/testimonial/data/testimonial";
import { TIMELINE_ITEMS } from "@/features/timeline/data/timeline";
import { cache } from "react";
import { fetchAchievementsServer } from "@/features/achievements/lib/achievements";
import { fetchAudioServer } from "@/features/audio/lib/audio";
import { fetchBadgesServer } from "@/features/badges/lib/badges";
import { fetchCertificationsServer } from "@/features/certifications/lib/certifications";
import { fetchConstantsServer } from "@/features/constants/lib/constants";
import { fetchCtaServer } from "@/features/cta/lib/cta";
import { fetchEducationServer } from "@/features/education/lib/education";
import { fetchFaqsServer } from "@/features/faqs/lib/faqs";
import { fetchFooterServer } from "@/features/footer/lib/footer";
import { fetchGalleryItemsServer } from "@/features/gallery/lib/gallery";
import { fetchHeroServer } from "@/features/hero/lib/hero";
import { fetchHighlightsServer } from "@/features/highlights/lib/highlights";
import { fetchLogosServer } from "@/features/logos/lib/logos";
import { fetchMediaPressServer } from "@/features/media-press/lib/media-press";
import { fetchPositionsOfResponsibilityServer } from "@/features/position-of-responsibility/lib/position-of-responsibility";
import { fetchProjectsServer } from "@/features/projects/lib/projects";
import { fetchStatisticsServer } from "@/features/statistics/lib/statistics";
import { fetchTechnologiesServer } from "@/features/technology/lib/technology";
import { fetchTestimonialsServer } from "@/features/testimonial/lib/testimonial";
import { fetchTimelineEntriesServer } from "@/features/timeline/lib/timeline";
import { getContentMode } from "@/lib/config/content-mode";
import { isSupabaseServerConfigured } from "@/lib/supabase";

type ConstantsSnapshot = Awaited<ReturnType<typeof fetchConstantsServer>>;

export interface PortfolioSnapshot {
  collections: Record<string, unknown[]>;
  constants: ConstantsSnapshot;
  cta: Awaited<ReturnType<typeof fetchCtaServer>>;
  audio: Awaited<ReturnType<typeof fetchAudioServer>>;
}

function assertNonEmpty(name: string, value: unknown) {
  const isNonEmptyArray = Array.isArray(value) && value.length > 0;
  const isNonEmptyRecord =
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.keys(value).length > 0;
  if (!isNonEmptyArray && !isNonEmptyRecord) {
    throw new Error(
      `Static content build failed: "${name}" has no hardcoded or fetched data.`
    );
  }
}

function validateHardcodedContent() {
  const hardcoded = {
    achievements: ACHIEVEMENTS,
    badges: BADGES,
    certifications: CERTIFICATIONS,
    constants: { PROFILE, SITE },
    cta: CTA,
    education: EDUCATION,
    faqs: FAQS,
    footer: FOOTER_SECTIONS,
    gallery: GALLERY_ITEMS,
    hero: HERO_ITEMS,
    highlights: HIGHLIGHTS,
    logos: LOGOS,
    "media-press": MEDIA_PRESS,
    positions: POSITIONS_OF_RESPONSIBILITY,
    projects: PROJECTS,
    statistics: STATISTICS,
    technologies: TECHNOLOGIES,
    testimonials: TESTIMONIALS,
    timeline: TIMELINE_ITEMS,
    audio: AUDIO_SOUNDS,
  };

  for (const [name, value] of Object.entries(hardcoded)) {
    assertNonEmpty(name, value);
  }
}

async function fetchSupabaseSnapshot(): Promise<PortfolioSnapshot> {
  if (!isSupabaseServerConfigured()) {
    throw new Error(
      "Static Supabase build failed: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY are required."
    );
  }

  const [
    constants,
    cta,
    audio,
    achievements,
    badges,
    certifications,
    education,
    faqs,
    footer,
    gallery,
    hero,
    highlights,
    logos,
    mediaPress,
    positions,
    projects,
    statistics,
    technologies,
    testimonials,
    timeline,
  ] = await Promise.all([
    fetchConstantsServer(),
    fetchCtaServer(),
    fetchAudioServer(),
    fetchAchievementsServer(),
    fetchBadgesServer(),
    fetchCertificationsServer(),
    fetchEducationServer(),
    fetchFaqsServer(),
    fetchFooterServer(),
    fetchGalleryItemsServer(),
    fetchHeroServer(),
    fetchHighlightsServer(),
    fetchLogosServer(),
    fetchMediaPressServer(),
    fetchPositionsOfResponsibilityServer(),
    fetchProjectsServer(),
    fetchStatisticsServer(),
    fetchTechnologiesServer(),
    fetchTestimonialsServer(),
    fetchTimelineEntriesServer(),
  ]);

  const snapshot: PortfolioSnapshot = {
    constants,
    cta,
    audio,
    collections: {
      achievements,
      badges,
      certifications,
      education,
      faqs,
      footer,
      gallery,
      hero,
      highlights,
      logos,
      "media-press": mediaPress,
      "positions-of-responsibility": positions,
      projects,
      statistics,
      technology: technologies,
      testimonials,
      timeline,
    },
  };

  if (!snapshot.constants.person || !snapshot.constants.siteConfig) {
    throw new Error(
      "Static Supabase build failed: person and site configuration data are required."
    );
  }
  assertNonEmpty("cta", snapshot.cta);
  assertNonEmpty("audio", snapshot.audio);
  for (const [name, value] of Object.entries(snapshot.collections)) {
    assertNonEmpty(name, value);
  }
  return snapshot;
}

export const loadPortfolioSnapshot = cache(
  async (): Promise<PortfolioSnapshot | undefined> => {
    const { staticContent, supabaseEnabled } = getContentMode();
    if (
      supabaseEnabled &&
      (!process.env.NEXT_PUBLIC_SUPABASE_URL ||
        !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    ) {
      throw new Error(
        "Supabase mode is enabled, but NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are required."
      );
    }
    if (!staticContent) {
      return undefined;
    }
    if (!supabaseEnabled) {
      validateHardcodedContent();
      return undefined;
    }
    return fetchSupabaseSnapshot();
  }
);
