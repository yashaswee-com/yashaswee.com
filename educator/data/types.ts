// Base types
export interface BaseItem {
  id: string;
  public: boolean;
  featured: boolean;
  priority: number;
}

// Achievement types
export interface Achievement extends BaseItem {
  title: string;
  description: string;
  image: string;
  url: string;
  number: string;
  date: string;
  status: string;
  category: string;
  rank: number;
  cashPrize: number;
  currency: string;
  icon: string;
}

// Gallery types
export interface GalleryItem extends BaseItem {
  title: string;
  description?: string;
  href?: string;
  image: string;
  category: string;
}

// Hero types
export interface HeroItem extends BaseItem {
  title: string;
  description?: string;
  href?: string;
  image: string;
  category: string;
}

// Highlight types
export interface Related {
  name: string;
  avatar: string;
  affiliation: string;
}

export interface Highlight extends BaseItem {
  title: string;
  description: string;
  image: string;
  related: Related[];
  url: string;
}

// Education types
export interface EducationItem extends BaseItem {
  title: string;
  description: string;
  organization: string;
  icon: string;
  duration: string;
}

// Certification types
export interface CertificationItem extends BaseItem {
  title: string;
  description: string;
  image: string;
  organization: string;
  logo: string;
  verificationUrl: string;
  dateOfCompletion: string;
}

// Position of Responsibility types
export interface Metric {
  value: number;
  unit: string;
  label: string;
  description: string;
}

export interface PositionOfResponsibilityItem extends BaseItem {
  title: string;
  description: string;
  image: string;
  content: string;
  author: string;
  role: string;
  organization: string;
  logo: string;
  metrics: Metric[];
}

// Technology types
export interface TechnologyItem extends BaseItem {
  icon: string;
  label: string;
  description: string;
  href: string;
}

// Project types
export interface ProjectCollaborator {
  name: string;
  avatar: string;
  role: string;
}

export interface ProjectTechnology {
  name: string;
  icon: string;
}

export interface ProjectAccordion {
  title: string;
  content: string;
}

export interface Project extends BaseItem {
  title: string;
  description: string;
  image: string;
  tagline: string;
  video: string;
  url?: string;
  year: string;
  collaborators: ProjectCollaborator[];
  technologies?: ProjectTechnology[];
  status?: string;
  link?: string;
  progress?: number;
  accordion?: ProjectAccordion[];
}

// Logo types
export interface Logo {
  id: string;
  description: string;
  image: string;
  className?: string;
}

// Testimonial types
export interface TestimonialItem extends BaseItem {
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
  type: string;
}

// Timeline types
export interface TimelineButton {
  url: string;
  text: string;
}

export interface TimelineEntry {
  version: string;
  date: string;
  title: string;
  description: string;
  items?: string[];
  image?: string;
  button?: TimelineButton;
}

// Statistics types
export interface Stat {
  id: string;
  value: number;
  prefix?: string;
  unit: string;
  label: string;
}

// Media Press types
export interface Post extends BaseItem {
  title: string;
  summary: string;
  publisher: string;
  publisherLogo: string;
  date: string;
  author: string;
  authorAvatar: string;
  authorRole: string;
  url: string;
  image: string;
  tags?: string[];
}

// FAQ types
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

// CTA types
export interface CtaProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  items?: string[];
  buttonIcon?: React.ReactNode;
}

// Footer types
export interface FooterLink {
  name: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

// Social Link types
export interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
  description: string;
}

// Educator/Author types
export interface Educator {
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  bio: string;
  image: string;
  socialLinks: SocialLink[];
  designation: string;
  department: string;
  university: string;
  location: string;
  featuredImage: string;
}

export interface Author {
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

// Site configuration types
export interface SiteSection {
  community: {
    title: string;
    description: string;
  };
  gallery: {
    title: string;
    description: string;
  };
  mediaPress: {
    title: string;
    description: string;
  };
  mentorshipImpact: {
    title: string;
    description: string;
  };
  featuredProject: {
    title: string;
    description: string;
  };
  statistic: {
    title: string;
    description: string;
    link: {
      text: string;
      url: string;
    };
  };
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
  banner: {
    title: string;
    description: string;
    linkText: string;
    linkUrl: string;
  };
  logos: {
    heading: string;
  };
  faq: {
    title: string;
    description: string;
  };
  timeline: {
    title: string;
    description: string;
  };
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
  studentOutreach: {
    title: string;
    description: string;
  };
  testimonial: {
    title: string;
    description: string;
  };
  patents: {
    title: string;
    description: string;
  };
  technology: {
    title: string;
    description: string;
  };
}

export interface Site {
  name: string;
  description: string;
  url: string;
  image: string;
  section: SiteSection;
}
