import type { ComponentType } from "react";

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
} from "@/components/icons";

export interface PortfolioSection {
  id: string;
  title: string;
  description: string;
  keywords: readonly string[];
  icon: ComponentType<{ className?: string }>;
  inMainNavigation: boolean;
}

export const portfolioSections: PortfolioSection[] = [
  { id: "hero", title: "Hero", description: "Introduction and main banner", keywords: ["hero", "introduction", "banner", "welcome"], icon: Home, inMainNavigation: true },
  { id: "about", title: "About", description: "Personal information and background", keywords: ["about", "personal", "background"], icon: User, inMainNavigation: false },
  { id: "statistics", title: "Statistics", description: "Key metrics and achievements overview", keywords: ["statistics", "metrics", "numbers"], icon: BarChart3, inMainNavigation: false },
  { id: "featured-projects", title: "Featured Projects", description: "Highlighted projects and work", keywords: ["featured", "projects", "work"], icon: Star, inMainNavigation: false },
  { id: "projects", title: "All Projects", description: "Complete project portfolio", keywords: ["projects", "portfolio", "work"], icon: Code, inMainNavigation: true },
  { id: "testimonial", title: "Testimonials", description: "Client and colleague testimonials", keywords: ["testimonials", "reviews", "feedback"], icon: MessageSquare, inMainNavigation: true },
  { id: "achievements", title: "Featured Achievements", description: "Key accomplishments and awards", keywords: ["achievements", "awards"], icon: Trophy, inMainNavigation: true },
  { id: "highlights", title: "Highlights", description: "Career highlights and notable moments", keywords: ["highlights", "moments", "career"], icon: Target, inMainNavigation: true },
  { id: "technology", title: "Technology", description: "Skills and technologies used", keywords: ["technology", "skills", "tools"], icon: Code, inMainNavigation: false },
  { id: "timeline", title: "Timeline", description: "Career timeline and milestones", keywords: ["timeline", "milestones"], icon: Calendar, inMainNavigation: false },
  { id: "position-of-responsibilities", title: "Positions of Responsibility", description: "Leadership roles and responsibilities", keywords: ["positions", "leadership"], icon: Briefcase, inMainNavigation: false },
  { id: "badges", title: "Badges", description: "Achievement badges and certifications", keywords: ["badges", "recognition"], icon: Award, inMainNavigation: false },
  { id: "media-press", title: "Media & Press", description: "Media coverage and press mentions", keywords: ["media", "press", "news"], icon: Newspaper, inMainNavigation: false },
  { id: "gallery", title: "Gallery", description: "Visual portfolio and images", keywords: ["gallery", "images", "photos"], icon: Image, inMainNavigation: false },
  { id: "education", title: "Education", description: "Academic background and qualifications", keywords: ["education", "academic"], icon: GraduationCap, inMainNavigation: false },
  { id: "certifications", title: "Certifications", description: "Professional certifications and courses", keywords: ["certifications", "courses"], icon: Award, inMainNavigation: false },
  { id: "faq", title: "FAQ", description: "Frequently asked questions", keywords: ["faq", "questions", "answers"], icon: HelpCircle, inMainNavigation: true },
  { id: "cta", title: "Call to Action", description: "Contact and next steps", keywords: ["cta", "contact"], icon: Heart, inMainNavigation: false },
  { id: "community", title: "Community", description: "Community involvement and contributions", keywords: ["community", "social"], icon: Users, inMainNavigation: false },
  { id: "contact", title: "Contact", description: "Get in touch and contact information", keywords: ["contact", "email"], icon: Mail, inMainNavigation: false },
];

export const portfolioSectionById = new Map(
  portfolioSections.map((section) => [section.id, section])
);
