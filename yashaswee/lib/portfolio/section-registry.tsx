import type { ComponentType } from "react";

import {
  About,
  Badges,
  Certifications,
  Community,
  Contact,
  Cta,
  Education,
  Faq,
  FeaturedAchievements,
  FeaturedProjects,
  Gallery,
  Highlights,
  Logos,
  MediaPress,
  PositionOfResponsibilities,
  Projects,
  Statistics,
  Technology,
  Testimonial,
  Timeline,
} from "@/components/folio";
import { CarouselHero } from "@/features/hero";

import { portfolioSectionById, portfolioSections } from "./sections";

const componentById: Record<string, ComponentType> = {
  hero: CarouselHero,
  about: About,
  statistics: Statistics,
  "featured-projects": FeaturedProjects,
  projects: Projects,
  testimonial: Testimonial,
  achievements: FeaturedAchievements,
  highlights: Highlights,
  technology: Technology,
  timeline: Timeline,
  "position-of-responsibilities": PositionOfResponsibilities,
  badges: Badges,
  "media-press": MediaPress,
  gallery: Gallery,
  education: Education,
  certifications: Certifications,
  faq: Faq,
  cta: Cta,
  community: Community,
  contact: Contact,
};

export const renderedPortfolioSections = portfolioSections.map((section) => {
  const Component = componentById[section.id];
  if (!Component) {
    throw new Error(
      `No component registered for portfolio section "${section.id}"`
    );
  }
  return { ...section, Component };
});

export const standaloneSections = {
  logos: Logos,
};

export function getPortfolioSection(id: string) {
  return portfolioSectionById.get(id);
}
