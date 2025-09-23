import { ReactNode, ReactElement } from "react";

/**
 * Social platform identifiers for the portfolio.
 * @description Defines the supported social media platforms and contact methods.
 */
export type SocialPlatform =
  | "linkedin"
  | "github"
  | "email"
  | "phone"
  | "website"
  | "medium";

/**
 * Social link configuration for the portfolio.
 * @description Represents a social media link with icon, URL, and metadata.
 */
export interface SocialLink {
  /** React icon component to display */
  icon: ReactElement;
  /** URL to the social platform or contact method */
  href: string;
  /** Display label for the link */
  label: string;
  /** Description for accessibility and tooltips */
  description: string;
}

/**
 * Person profile configuration.
 * @description Contains all personal information and contact details for the portfolio owner.
 */
export interface Person {
  /** First name of the person */
  firstName: string;
  /** Last name of the person */
  lastName: string;
  /** Full name for display purposes */
  fullName: string;
  /** Email address for contact */
  email: string;
  /** Phone number for contact */
  phone: string;
  /** Street address */
  address: string;
  /** City of residence */
  city: string;
  /** State or province */
  state: string;
  /** Postal/ZIP code */
  zip: string;
  /** Country of residence */
  country: string;
  /** Professional biography or summary */
  bio: string;
  /** Path to profile image */
  image: string;
  /** Array of social media links */
  socialLinks: SocialLink[];
  /** Professional designation or title */
  designation: string;
  /** Department or division */
  department: string;
  /** University or institution */
  university: string;
  /** General location description */
  location: string;
  /** Path to featured/hero image */
  featuredImage: string;
}

/**
 * Site configuration and metadata.
 * @description Contains global site settings, SEO metadata, and section configurations.
 */
export interface SiteConfig {
  /** Site name for branding */
  name: string;
  /** Site description for SEO */
  description: string;
  /** Site URL for canonical links */
  url: string;
  /** Default OG image for social sharing */
  image: string;
  /** Section-specific configurations */
  section: {
    [key: string]: {
      /** Section title */
      title: string;
      /** Section description */
      description: string;
      /** Section icon component */
      icon: ReactElement;
      /** Optional link configuration */
      link?: {
        /** Link text */
        text: string;
        /** Link URL */
        url: string;
      };
      /** Optional button configurations */
      buttons?: {
        /** Primary action button */
        primary: {
          /** Button text */
          text: string;
          /** Button URL */
          url: string;
        };
        /** Secondary action button */
        secondary?: {
          /** Button text */
          text: string;
          /** Button URL */
          url: string;
        };
      };
    };
  };
}

/**
 * Base component props with common properties.
 * @description Provides common props that most components should support.
 */
export interface BaseComponentProps {
  /** Additional CSS classes to apply */
  className?: string;
  /** Child components to render */
  children?: ReactNode;
}

/**
 * Section component props with layout options.
 * @description Extends base component props with section-specific properties.
 */
export interface SectionProps extends BaseComponentProps {
  /** Unique identifier for the section */
  id?: string;
  /** Section title */
  title?: string;
  /** Section description */
  description?: string;
  /** Background variant for styling */
  background?: "default" | "muted" | "accent";
}

/**
 * Page metadata for SEO and social sharing.
 * @description Contains metadata for individual pages including title, description, and images.
 */
export interface PageMetadata {
  /** Page title for browser tab and SEO */
  title: string;
  /** Page description for SEO and social sharing */
  description: string;
  /** Page-specific OG image */
  image?: string;
  /** SEO keywords */
  keywords?: string[];
  /** Whether to exclude from search engine indexing */
  noIndex?: boolean;
}

/**
 * API response wrapper for consistent API responses.
 * @description Generic wrapper for API responses with success/error handling.
 */
export interface ApiResponse<T = unknown> {
  /** Whether the request was successful */
  success: boolean;
  /** Response data (if successful) */
  data?: T;
  /** Error message (if failed) */
  error?: string;
  /** Additional message for context */
  message?: string;
}

/**
 * Contact form data structure.
 * @description Represents the data structure for contact form submissions.
 */
export interface ContactFormData {
  /** Sender's name */
  name: string;
  /** Sender's email address */
  email: string;
  /** Email subject */
  subject: string;
  /** Email message content */
  message: string;
}

/**
 * Theme configuration options.
 * @description Defines available theme modes for the application.
 */
export type Theme = "light" | "dark" | "system";

/**
 * Animation type definitions.
 * @description Available animation types for components.
 */
export type AnimationType =
  | "fadeIn"
  | "slideUp"
  | "slideDown"
  | "slideLeft"
  | "slideRight"
  | "scale"
  | "none";

/**
 * Animation delay options.
 * @description Timing options for animation delays.
 */
export type AnimationDelay = "none" | "short" | "medium" | "long";

/**
 * Layout type options.
 * @description Available layout configurations for components.
 */
export type LayoutType = "default" | "centered" | "full-width" | "sidebar";

/**
 * Spacing size options.
 * @description Standard spacing sizes for consistent design.
 */
export type SpacingSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";

/**
 * Utility type for making specific fields optional.
 * @description Makes specified keys of a type optional while keeping others required.
 */
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Utility type for making specific fields required.
 * @description Makes specified keys of a type required while keeping others optional.
 */
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

/**
 * Utility type for making all fields optional except specified ones.
 * @description Makes all fields optional except the specified keys.
 */
export type PartialExcept<T, K extends keyof T> = Partial<T> & Pick<T, K>;
