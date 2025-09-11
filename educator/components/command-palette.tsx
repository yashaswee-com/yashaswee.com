"use client";

import * as React from "react";
import {
  Home,
  User,
  Trophy,
  GraduationCap,
  Briefcase,
  Star,
  MessageSquare,
  Users,
  FileText,
  Code,
  Award,
  BarChart3,
  HelpCircle,
  Mail,
  Heart,
  Calendar,
  Target,
  Newspaper,
  Image,
  Sun,
  Moon,
  Monitor,
  Keyboard,
} from "lucide-react";
import { useTheme } from "next-themes";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useButtonClickSound } from "@/hooks/use-button-click-sound";

interface Section {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  keywords: string[];
}

const sections: Section[] = [
  {
    id: "hero",
    title: "Hero",
    description: "Introduction and main banner",
    icon: Home,
    keywords: ["hero", "introduction", "banner", "welcome", "main"],
  },
  {
    id: "about",
    title: "About",
    description: "Personal information and background",
    icon: User,
    keywords: ["about", "personal", "background", "info", "introduction"],
  },
  {
    id: "statistics",
    title: "Statistics",
    description: "Key metrics and achievements overview",
    icon: BarChart3,
    keywords: ["statistics", "stats", "metrics", "numbers", "overview"],
  },
  {
    id: "timeline",
    title: "Timeline",
    description: "Career timeline and milestones",
    icon: Calendar,
    keywords: ["timeline", "career", "milestones", "history", "journey"],
  },
  {
    id: "featured-projects",
    title: "Featured Projects",
    description: "Highlighted projects and work",
    icon: Star,
    keywords: ["featured", "projects", "work", "portfolio", "highlighted"],
  },
  {
    id: "projects",
    title: "All Projects",
    description: "Complete project portfolio",
    icon: Code,
    keywords: ["projects", "portfolio", "work", "all", "complete"],
  },
  {
    id: "featured-achievements",
    title: "Featured Achievements",
    description: "Key accomplishments and awards",
    icon: Trophy,
    keywords: [
      "achievements",
      "awards",
      "accomplishments",
      "featured",
      "trophy",
    ],
  },
  {
    id: "highlights",
    title: "Highlights",
    description: "Career highlights and notable moments",
    icon: Target,
    keywords: ["highlights", "notable", "moments", "career", "key"],
  },
  {
    id: "technology",
    title: "Technology",
    description: "Skills and technologies used",
    icon: Code,
    keywords: ["technology", "skills", "tech", "tools", "programming"],
  },
  {
    id: "position-of-responsibilities",
    title: "Positions of Responsibility",
    description: "Leadership roles and responsibilities",
    icon: Briefcase,
    keywords: [
      "positions",
      "responsibility",
      "leadership",
      "roles",
      "management",
    ],
  },
  {
    id: "badges",
    title: "Badges",
    description: "Achievement badges and certifications",
    icon: Award,
    keywords: [
      "badges",
      "achievements",
      "certifications",
      "awards",
      "recognition",
    ],
  },
  {
    id: "media-press",
    title: "Media & Press",
    description: "Media coverage and press mentions",
    icon: Newspaper,
    keywords: ["media", "press", "coverage", "news", "publications"],
  },
  {
    id: "gallery",
    title: "Gallery",
    description: "Visual portfolio and images",
    icon: Image,
    keywords: ["gallery", "images", "photos", "visual", "pictures"],
  },
  {
    id: "education",
    title: "Education",
    description: "Academic background and qualifications",
    icon: GraduationCap,
    keywords: [
      "education",
      "academic",
      "qualifications",
      "degree",
      "university",
    ],
  },
  {
    id: "certifications",
    title: "Certifications",
    description: "Professional certifications and courses",
    icon: Award,
    keywords: [
      "certifications",
      "courses",
      "professional",
      "certificates",
      "training",
    ],
  },
  {
    id: "testimonial",
    title: "Testimonials",
    description: "Client and colleague testimonials",
    icon: MessageSquare,
    keywords: [
      "testimonials",
      "reviews",
      "feedback",
      "clients",
      "recommendations",
    ],
  },
  {
    id: "faq",
    title: "FAQ",
    description: "Frequently asked questions",
    icon: HelpCircle,
    keywords: ["faq", "questions", "answers", "help", "frequently"],
  },
  {
    id: "cta",
    title: "Call to Action",
    description: "Contact and next steps",
    icon: Heart,
    keywords: ["cta", "contact", "action", "next", "steps"],
  },
  {
    id: "community",
    title: "Community",
    description: "Community involvement and contributions",
    icon: Users,
    keywords: [
      "community",
      "involvement",
      "contributions",
      "social",
      "networking",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    description: "Get in touch and contact information",
    icon: Mail,
    keywords: ["contact", "touch", "email", "reach", "connect"],
  },
];

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const { setTheme } = useTheme();
  const { handleClick } = useButtonClickSound({ soundKey: "BUTTON_CLICK" });

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setOpen(false);
    }
  };

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    setOpen(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search sections..." />
      <CommandList>
        <CommandEmpty>No sections found.</CommandEmpty>
        <CommandGroup heading="Portfolio Sections">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <CommandItem
                key={section.id}
                value={`${section.title} ${section.description} ${section.keywords.join(" ")}`}
                onSelect={() => scrollToSection(section.id)}
                className="flex items-center gap-3"
              >
                <Icon className="h-4 w-4" />
                <div className="flex flex-col">
                  <span className="font-medium">{section.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {section.description}
                  </span>
                </div>
              </CommandItem>
            );
          })}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Quick Actions">
          <CommandItem
            onSelect={handleClick(() => {
              window.open("/Yashaswee_Kesharwani_CV.pdf", "_blank");
              setOpen(false);
            })}
            className="flex items-center gap-3"
          >
            <FileText className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">Download Resume</span>
              <span className="text-xs text-muted-foreground">
                Get my latest CV
              </span>
            </div>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              window.open("mailto:yashaswee.kesharwani@gmail.com", "_blank");
              setOpen(false);
            }}
            className="flex items-center gap-3"
          >
            <Mail className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">Send Email</span>
              <span className="text-xs text-muted-foreground">
                Contact me directly
              </span>
            </div>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Theme">
          <CommandItem
            onSelect={() => handleThemeChange("light")}
            className="flex items-center gap-3"
          >
            <Sun className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">Light Theme</span>
              <span className="text-xs text-muted-foreground">
                Switch to light mode
              </span>
            </div>
          </CommandItem>
          <CommandItem
            onSelect={() => handleThemeChange("dark")}
            className="flex items-center gap-3"
          >
            <Moon className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">Dark Theme</span>
              <span className="text-xs text-muted-foreground">
                Switch to dark mode
              </span>
            </div>
          </CommandItem>
          <CommandItem
            onSelect={() => handleThemeChange("system")}
            className="flex items-center gap-3"
          >
            <Monitor className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">System Theme</span>
              <span className="text-xs text-muted-foreground">
                Use system preference
              </span>
            </div>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Keyboard Shortcuts">
          <CommandItem
            onSelect={() => {}}
            className="flex items-center gap-3 cursor-default"
          >
            <Keyboard className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">Theme Toggle</span>
              <span className="text-xs text-muted-foreground">
                Press Cmd+K (Mac) or Ctrl+K (Windows/Linux)
              </span>
            </div>
          </CommandItem>
          <CommandItem
            onSelect={() => {}}
            className="flex items-center gap-3 cursor-default"
          >
            <Keyboard className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">Command Palette</span>
              <span className="text-xs text-muted-foreground">
                Press Cmd+J (Mac) or Ctrl+J (Windows/Linux)
              </span>
            </div>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
