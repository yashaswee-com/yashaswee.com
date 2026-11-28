import type { ComponentType, ReactNode } from "react";
import {
  Award,
  BarChart3,
  Briefcase,
  Calendar,
  Code,
  GraduationCap,
  Heart,
  HelpCircle,
  Home,
  Image,
  Mail,
  MessageSquare,
  Newspaper,
  Star,
  Target,
  Trophy,
  User,
  Users,
} from "lucide-react";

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

export interface PortfolioSectionDescriptor {
  id: string;
  title: string;
  description: string;
  keywords: string[];
  icon: ComponentType<{ className?: string }>;
  render: () => ReactNode;
  inMainNavigation?: boolean;
}

const section = (
  descriptor: Omit<PortfolioSectionDescriptor, "render">,
  Component: ComponentType
): PortfolioSectionDescriptor => ({
  ...descriptor,
  render: () => <Component />,
});

export const portfolioSections: PortfolioSectionDescriptor[] = [
  section(
    {
      id: "hero",
      title: "Hero",
      description: "Introduction and main banner",
      keywords: ["hero", "introduction", "banner", "welcome", "main"],
      icon: Home,
    },
    CarouselHero
  ),
  section(
    {
      id: "about",
      title: "About",
      description: "Personal information and background",
      keywords: ["about", "personal", "background", "info", "introduction"],
      icon: User,
    },
    About
  ),
  section(
    {
      id: "statistics",
      title: "Statistics",
      description: "Key metrics and achievements overview",
      keywords: ["statistics", "stats", "metrics", "numbers", "overview"],
      icon: BarChart3,
    },
    Statistics
  ),
  section(
    {
      id: "featured-projects",
      title: "Featured Projects",
      description: "Highlighted projects and work",
      keywords: ["featured", "projects", "work", "portfolio"],
      icon: Star,
      inMainNavigation: true,
    },
    FeaturedProjects
  ),
  section(
    {
      id: "projects",
      title: "All Projects",
      description: "Complete project portfolio",
      keywords: ["projects", "portfolio", "work", "all"],
      icon: Code,
      inMainNavigation: true,
    },
    Projects
  ),
  section(
    {
      id: "testimonial",
      title: "Testimonials",
      description: "Client and colleague testimonials",
      keywords: ["testimonials", "reviews", "feedback", "recommendations"],
      icon: MessageSquare,
      inMainNavigation: true,
    },
    Testimonial
  ),
  section(
    {
      id: "achievements",
      title: "Featured Achievements",
      description: "Key accomplishments and awards",
      keywords: ["achievements", "awards", "accomplishments"],
      icon: Trophy,
      inMainNavigation: true,
    },
    FeaturedAchievements
  ),
  section(
    {
      id: "highlights",
      title: "Highlights",
      description: "Career highlights and notable moments",
      keywords: ["highlights", "notable", "moments", "career"],
      icon: Target,
      inMainNavigation: true,
    },
    Highlights
  ),
  section(
    {
      id: "technology",
      title: "Technology",
      description: "Skills and technologies used",
      keywords: ["technology", "skills", "tools", "programming"],
      icon: Code,
    },
    Technology
  ),
  section(
    {
      id: "timeline",
      title: "Timeline",
      description: "Career timeline and milestones",
      keywords: ["timeline", "career", "milestones", "history"],
      icon: Calendar,
    },
    Timeline
  ),
  section(
    {
      id: "position-of-responsibilities",
      title: "Positions of Responsibility",
      description: "Leadership roles and responsibilities",
      keywords: ["positions", "responsibility", "leadership", "roles"],
      icon: Briefcase,
    },
    PositionOfResponsibilities
  ),
  section(
    {
      id: "badges",
      title: "Badges",
      description: "Achievement badges and certifications",
      keywords: ["badges", "achievements", "recognition"],
      icon: Award,
    },
    Badges
  ),
  section(
    {
      id: "media-press",
      title: "Media & Press",
      description: "Media coverage and press mentions",
      keywords: ["media", "press", "coverage", "news"],
      icon: Newspaper,
    },
    MediaPress
  ),
  section(
    {
      id: "gallery",
      title: "Gallery",
      description: "Visual portfolio and images",
      keywords: ["gallery", "images", "photos", "visual"],
      icon: Image,
    },
    Gallery
  ),
  section(
    {
      id: "education",
      title: "Education",
      description: "Academic background and qualifications",
      keywords: ["education", "academic", "qualifications", "university"],
      icon: GraduationCap,
    },
    Education
  ),
  section(
    {
      id: "certifications",
      title: "Certifications",
      description: "Professional certifications and courses",
      keywords: ["certifications", "courses", "professional"],
      icon: Award,
    },
    Certifications
  ),
  section(
    {
      id: "faq",
      title: "FAQ",
      description: "Frequently asked questions",
      keywords: ["faq", "questions", "answers", "help"],
      icon: HelpCircle,
      inMainNavigation: true,
    },
    Faq
  ),
  section(
    {
      id: "cta",
      title: "Call to Action",
      description: "Contact and next steps",
      keywords: ["cta", "contact", "action", "next"],
      icon: Heart,
    },
    Cta
  ),
  section(
    {
      id: "community",
      title: "Community",
      description: "Community involvement and contributions",
      keywords: ["community", "involvement", "social"],
      icon: Users,
    },
    Community
  ),
  section(
    {
      id: "contact",
      title: "Contact",
      description: "Get in touch and contact information",
      keywords: ["contact", "email", "reach", "connect"],
      icon: Mail,
    },
    Contact
  ),
];

export const portfolioSectionRegistry = new Map(
  portfolioSections.map((descriptor) => [descriptor.id, descriptor])
);

export function getPortfolioSection(id: string) {
  return portfolioSectionRegistry.get(id);
}
