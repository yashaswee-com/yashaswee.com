import { ReactNode } from "react";

/**
 * Protected route configuration.
 * @description Configuration for password-protected routes.
 */
export type ProtectedRoutesConfig = Record<`/${string}`, boolean>;

/**
 * Base interface for all content items.
 * @description Provides common properties that all content items should have.
 */
export interface BaseItem {
  /** Unique identifier for the item */
  id: string;
  /** Whether the item should be publicly visible */
  public: boolean;
  /** Whether the item should be featured prominently */
  featured: boolean;
  /** Priority for sorting (higher numbers = higher priority) */
  priority: number;
}

/**
 * Achievement data structure.
 * @description Represents awards, recognitions, and accomplishments.
 */
export interface Achievement extends BaseItem {
  /** Title of the achievement */
  title: string;
  /** Detailed description of the achievement */
  description: string;
  /** Path to achievement image (deprecated in favor of thumbnailUrl) */
  image?: string;
  /** Media type for this achievement item */
  type?: "image" | "video";
  /** URL to the asset (video URL for video type). Required when type is 'video' */
  assetUrl?: string;
  /** URL to the thumbnail image (used for both image and video types) */
  thumbnailUrl?: string;
  /** URL to more information about the achievement */
  url: string;
  /** Number or count associated with the achievement */
  number: string;
  /** Date when the achievement was received */
  date: string;
  /** Current status of the achievement */
  status: string;
  /** Category classification of the achievement */
  category: string;
  /** Ranking or position achieved */
  rank: number;
  /** Cash prize amount (if applicable) */
  cashPrize: number;
  /** Currency for the cash prize */
  currency: string;
  /** Icon identifier for display */
  icon: string;
}

/**
 * Gallery item data structure.
 * @description Represents images and media in the gallery section.
 */
export interface GalleryItem extends BaseItem {
  /** Title of the gallery item */
  title: string;
  /** Optional description of the gallery item */
  description?: string;
  /** Optional link URL for the gallery item */
  href?: string;
  /** Path to the gallery item image (deprecated in favor of thumbnailUrl) */
  image?: string;
  /** Media type for the gallery item */
  type?: "image" | "video";
  /** URL to the asset (video URL for video type). Required when type is 'video' */
  assetUrl?: string;
  /** URL to the thumbnail image (used for both image and video types) */
  thumbnailUrl?: string;
  /** Category for organizing gallery items */
  category: string;
}

/**
 * Hero section item data structure.
 * @description Represents items displayed in the hero section.
 */
export interface HeroItem extends BaseItem {
  /** Title of the hero item */
  title: string;
  /** Optional description of the hero item */
  description?: string;
  /** Optional link URL for the hero item */
  href?: string;
  /** Type of media content - either 'image' or 'video' */
  type: "image" | "video";
  /** URL to the asset (video URL for video type, same as image for image type) */
  assetUrl: string;
  /** URL to the thumbnail image (mandatory for both types) */
  thumbnailUrl: string;
  /** Category for organizing hero items */
  category: string;
}

/**
 * Related person information for highlights.
 * @description Contains information about people related to a highlight.
 */
export interface Related {
  /** Name of the related person */
  name: string;
  /** Avatar image path */
  avatar: string;
  /** Organization or affiliation */
  affiliation: string;
}

/**
 * Highlight data structure.
 * @description Represents featured highlights or key accomplishments.
 */
export interface Highlight extends BaseItem {
  /** Title of the highlight */
  title: string;
  /** Description of the highlight */
  description: string;
  /** Path to highlight image */
  image: string;
  /** Array of related people */
  related: Related[];
  /** URL to more information */
  url: string;
}

/**
 * Education item data structure.
 * @description Represents educational background and qualifications.
 */
export interface EducationItem extends BaseItem {
  /** Title of the education item */
  title: string;
  /** Description of the education */
  description: string;
  /** Institution or organization name */
  organization: string;
  /** Icon identifier for display */
  icon: string;
  /** Duration of the education */
  duration: string;
}

/**
 * Certification data structure.
 * @description Represents professional certifications and credentials.
 */
export interface CertificationItem extends BaseItem {
  /** Title of the certification */
  title: string;
  /** Description of the certification */
  description: string;
  /** Path to certification image */
  image: string;
  /** Issuing organization */
  organization: string;
  /** Organization logo path */
  logo: string;
  /** URL for verification */
  verificationUrl: string;
  /** Date of completion */
  dateOfCompletion: string;
}

/**
 * Metric data for position of responsibility.
 * @description Represents quantitative metrics for leadership roles.
 */
export interface Metric {
  /** Numeric value of the metric */
  value: number;
  /** Unit of measurement */
  unit: string;
  /** Label describing the metric */
  label: string;
  /** Detailed description of the metric */
  description: string;
}

/**
 * Position of responsibility data structure.
 * @description Represents leadership roles and responsibilities held.
 */
export interface PositionOfResponsibilityItem extends BaseItem {
  /** Title of the position */
  title: string;
  /** Description of the position */
  description: string;
  /** Path to position image */
  image: string;
  /** Detailed content about the position */
  content: string;
  /** Author or person in the position */
  author: string;
  /** Role or job title */
  role: string;
  /** Organization name */
  organization: string;
  /** Organization logo path */
  logo: string;
  /** Array of metrics achieved */
  metrics: Metric[];
}

/**
 * Technology item data structure.
 * @description Represents technologies, tools, and skills.
 */
export interface TechnologyItem extends BaseItem {
  /** Icon identifier for the technology */
  icon: string;
  /** Display label for the technology */
  label: string;
  /** Description of the technology */
  description: string;
  /** URL to learn more about the technology */
  href: string;
}

/**
 * Project collaborator information.
 * @description Contains information about project team members.
 */
export interface ProjectCollaborator {
  /** Name of the collaborator */
  name: string;
  /** Avatar image path */
  avatar: string;
  /** Role in the project */
  role: string;
}

/**
 * Technology used in a project.
 * @description Represents technologies and tools used in a project.
 */
export interface ProjectTechnology {
  /** Name of the technology */
  name: string;
  /** Icon identifier for the technology */
  icon: string;
}

/**
 * Component item for project components.
 * @description Represents technologies, skills, tools, or other components that a project stands on.
 */
export interface ComponentItem {
  /** Name of the component */
  name: string;
  /** Cloudinary URL for the component image */
  image: string;
  /** Title of the component */
  title: string;
  /** Description of the component */
  description: string;
}

/**
 * Accordion content for project details.
 * @description Represents expandable content sections in project descriptions.
 */
export interface ProjectAccordion {
  /** Title of the accordion section */
  title: string;
  /** Content of the accordion section */
  content: string;
}

/**
 * Project data structure.
 * @description Represents software projects, applications, and work samples.
 */
export interface Project extends BaseItem {
  /** Title of the project */
  title: string;
  /** Description of the project */
  description: string;
  /** Path to project image */
  image: string;
  /** Icon for the project */
  icon: string;
  /** Short tagline for the project */
  tagline: string;
  /** Path to project video (deprecated in favor of media fields) */
  video?: string;
  /** Media type for the project preview */
  type?: "image" | "video";
  /** URL to the asset (video URL for video type). Required when type is 'video' */
  assetUrl?: string;
  /** URL to the thumbnail image (used for both image and video types) */
  thumbnailUrl?: string;
  /** Optional URL to the project */
  url?: string;
  /** Year the project was completed */
  year: string;
  /** Array of project collaborators */
  collaborators: ProjectCollaborator[];
  /** Array of technologies used */
  technologies?: ProjectTechnology[];
  /** Array of components that the project stands on */
  components?: ComponentItem[];
  /** Current status of the project */
  status?: string;
  /** Number of users the project serves, formatted for display */
  userCount?: string;
  /** Link to project details */
  link?: string;
  /** Progress percentage (0-100) */
  progress?: number;
  /** Array of accordion sections for detailed information */
  accordion?: ProjectAccordion[];
  /** ISO timestamp when the project record was last updated */
  updatedAt?: string;
}

/**
 * Logo data structure.
 * @description Represents company or organization logos.
 */
export interface Logo {
  /** Unique identifier for the logo */
  id: string;
  /** Description of the logo */
  description: string;
  /** Path to the logo image */
  image: string;
  /** Optional CSS classes for styling */
  className?: string;
}

/**
 * Badge data structure.
 * @description Represents badges, certifications, and achievements from various platforms.
 */
export interface Badge {
  /** Unique identifier for the badge */
  id: string;
  /** Title of the badge */
  title: string;
  /** Description of the badge */
  description: string;
  /** Path to the badge image */
  image: string;
  /** Platform where the badge was earned (e.g., Topmate, CodeChef, LeetCode) */
  platform: string;
  /** Date when the badge was issued */
  issueDate: string;
  /** Optional CSS classes for styling */
  className?: string;
}

/**
 * Testimonial data structure.
 * @description Represents testimonials and recommendations.
 */
export interface TestimonialItem extends BaseItem {
  /** Name of the person giving the testimonial */
  name: string;
  /** Role or position of the person */
  role: string;
  /** Content of the testimonial */
  content: string;
  /** Rating (1-5 stars) */
  rating: number;
  /** Path to person's image */
  image: string;
  /** Type of testimonial */
  type: string;
  /** Profile URL */
  profile: string;
}

/**
 * Timeline button configuration.
 * @description Represents action buttons in timeline entries.
 */
export interface TimelineButton {
  /** URL for the button action */
  url: string;
  /** Text displayed on the button */
  text: string;
}

/**
 * Timeline entry data structure.
 * @description Represents events and milestones in a timeline.
 */
export interface TimelineEntry {
  /** Version or identifier for the entry */
  version: string;
  /** Date of the timeline event */
  date: string;
  /** Title of the timeline event */
  title: string;
  /** Description of the timeline event */
  description: string;
  /** Optional list of items or features */
  items?: string[];
  /** Optional image for the timeline event */
  image?: string;
  /** Optional action button */
  button?: TimelineButton;
}

/**
 * Statistics data structure.
 * @description Represents numerical statistics and metrics.
 */
export interface Stat {
  /** Unique identifier for the statistic */
  id: string;
  /** Numeric value of the statistic */
  value: number;
  /** Optional prefix for the value */
  prefix?: string;
  /** Unit of measurement */
  unit: string;
  /** Label describing the statistic */
  label: string;
}

/**
 * Media press post data structure.
 * @description Represents media coverage, articles, and press mentions.
 */
export interface Post extends BaseItem {
  /** Title of the post or article */
  title: string;
  /** Summary of the post content */
  summary: string;
  /** Publisher or media outlet name */
  publisher: string;
  /** Path to publisher logo */
  publisherLogo: string;
  /** Publication date */
  date: string;
  /** Author name */
  author: string;
  /** Path to author avatar */
  authorAvatar: string;
  /** Author's role or title */
  authorRole: string;
  /** URL to the full article */
  url: string;
  /** Path to article image */
  image: string;
  /** Optional tags for categorization */
  tags?: string[];
}

/**
 * FAQ item data structure.
 * @description Represents frequently asked questions and answers.
 */
export interface FaqItem {
  /** Unique identifier for the FAQ item */
  id: string;
  /** The question being asked */
  question: string;
  /** The answer to the question */
  answer: string;
}

/**
 * CTA (Call to Action) component props.
 * @description Configuration for call-to-action sections.
 */
export interface CtaProps {
  /** Optional title for the CTA section */
  title?: string;
  /** Optional description for the CTA section */
  description?: string;
  /** Optional button text */
  buttonText?: string;
  /** Optional button URL */
  buttonUrl?: string;
  /** Optional list of items or features */
  items?: string[];
  /** Optional button icon */
  buttonIcon?: ReactNode;
}

/**
 * Footer link data structure.
 * @description Represents links in the footer navigation.
 */
export interface FooterLink {
  /** Display name of the link */
  name: string;
  /** URL for the link */
  href: string;
  /** Optional icon for the link */
  icon?: ReactNode;
}

/**
 * Footer section data structure.
 * @description Represents a section of links in the footer.
 */
export interface FooterSection {
  /** Title of the footer section */
  title: string;
  /** Array of links in the section */
  links: FooterLink[];
}

/**
 * Software engineer profile data structure.
 * @description Contains personal information for the portfolio owner.
 */
export interface SoftwareEngineerProfile {
  /** First name */
  firstName: string;
  /** Last name */
  lastName: string;
  /** Full name for display */
  fullName: string;
  /** Email address */
  email: string;
  /** Phone number */
  phone: string;
  /** Street address */
  address: string;
  /** City */
  city: string;
  /** State or province */
  state: string;
  /** Postal/ZIP code */
  zip: string;
  /** Country */
  country: string;
  /** Professional biography */
  bio: string;
  /** Profile image path */
  image: string;
  /** Social media links */
  socialLinks: Array<{
    icon: ReactNode;
    href: string;
    label: string;
    description: string;
  }>;
  /** Professional designation */
  designation: string;
  /** Department or division */
  department: string;
  /** University or institution */
  university: string;
  /** General location */
  location: string;
  /** Featured image path */
  featuredImage: string;
}

/**
 * Author data structure.
 * @description Contains basic author information for content attribution.
 */
export interface Author {
  /** First name */
  firstName: string;
  /** Last name */
  lastName: string;
  /** Full name for display */
  fullName: string;
  /** Email address */
  email: string;
  /** Phone number */
  phone: string;
  /** Street address */
  address: string;
  /** City */
  city: string;
  /** State or province */
  state: string;
  /** Postal/ZIP code */
  zip: string;
  /** Country */
  country: string;
}

/**
 * Site section configuration.
 * @description Contains configuration for different sections of the site.
 */
export interface SiteSection {
  /** Community section configuration */
  community: {
    title: string;
    description: string;
  };
  /** Gallery section configuration */
  gallery: {
    title: string;
    description: string;
  };
  /** Media press section configuration */
  mediaPress: {
    title: string;
    description: string;
  };
  /** Mentorship impact section configuration */
  mentorshipImpact: {
    title: string;
    description: string;
  };
  /** Featured project section configuration */
  featuredProject: {
    title: string;
    description: string;
  };
  /** Statistics section configuration */
  statistic: {
    title: string;
    description: string;
    link: {
      text: string;
      url: string;
    };
  };
  /** Featured patent section configuration */
  featuredPatent: {
    title: string;
    description: string;
    buttons: {
      primary: {
        text: string;
        url: string;
      };
      secondary: {
        text: string;
        url: string;
      };
    };
  };
  /** Banner section configuration */
  banner: {
    title: string;
    description: string;
    linkText: string;
    linkUrl: string;
  };
  /** Logos section configuration */
  logos: {
    heading: string;
  };
  /** Badges section configuration */
  badges: {
    title: string;
    description: string;
    icon: ReactNode;
  };
  /** FAQ section configuration */
  faq: {
    title: string;
    description: string;
  };
  /** Timeline section configuration */
  timeline: {
    title: string;
    description: string;
  };
  /** Achievement section configuration */
  achievement: {
    title: string;
    description: string;
    buttons: {
      primary: {
        text: string;
        url: string;
      };
      secondary: {
        text: string;
        url: string;
      };
    };
  };
  /** Student outreach section configuration */
  studentOutreach: {
    title: string;
    description: string;
  };
  /** Testimonial section configuration */
  testimonial: {
    title: string;
    description: string;
  };
  /** Patents section configuration */
  patents: {
    title: string;
    description: string;
  };
  /** Technology section configuration */
  technology: {
    title: string;
    description: string;
  };
}

/**
 * Site configuration data structure.
 * @description Contains global site configuration and section settings.
 */
export interface Site {
  /** Site name */
  name: string;
  /** Site description */
  description: string;
  /** Site URL */
  url: string;
  /** Default site image */
  image: string;
  /** Section-specific configurations */
  section: SiteSection;
}
