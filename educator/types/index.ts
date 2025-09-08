/**
 * Type definitions for the Educator Portfolio
 *
 * This file serves as the central export point for all type definitions
 * used throughout the application. Types are organized into two main categories:
 *
 * - Config Types: Site configuration, component props, and application settings
 * - Content Types: Data models for content, achievements, projects, and other entities
 *
 * @fileoverview Central type exports for the educator portfolio application
 */

// Export all configuration types
export type {
  SocialPlatform,
  SocialLink,
  Person,
  SiteConfig,
  BaseComponentProps,
  SectionProps,
  PageMetadata,
  ApiResponse,
  ContactFormData,
  Theme,
  AnimationType,
  AnimationDelay,
  LayoutType,
  SpacingSize,
  Optional,
  RequiredFields,
  PartialExcept,
} from "./config.types";

// Export all content types
export type {
  BaseItem,
  Achievement,
  GalleryItem,
  HeroItem,
  Related,
  Highlight,
  EducationItem,
  CertificationItem,
  Metric,
  PositionOfResponsibilityItem,
  TechnologyItem,
  ProjectCollaborator,
  ProjectTechnology,
  ProjectAccordion,
  Project,
  Logo,
  Badge,
  TestimonialItem,
  TimelineButton,
  TimelineEntry,
  Stat,
  Post,
  FaqItem,
  CtaProps,
  FooterLink,
  FooterSection,
  Educator,
  Author,
  SiteSection,
  Site,
} from "./content.types";

// Re-export commonly used types for convenience
export type {
  // Most commonly used types
  Person as EducatorProfile,
  SiteConfig as SiteConfiguration,
} from "./config.types";

export type {
  Achievement as AchievementData,
  Project as ProjectData,
  EducationItem as EducationData,
  CertificationItem as CertificationData,
  TestimonialItem as TestimonialData,
  GalleryItem as GalleryData,
  Highlight as HighlightData,
  TechnologyItem as TechnologyData,
  PositionOfResponsibilityItem as PositionData,
  TimelineEntry as TimelineData,
  Post as MediaPressData,
  FaqItem as FAQData,
  Stat as StatisticsData,
  Logo as LogoData,
  Badge as BadgeData,
} from "./content.types";
