import type {
  Achievement,
  Highlight,
  Project,
  SiteConfig,
} from "@/types";
import type { PersonFromDB } from "@/features/constants";

export interface PortfolioNavigationSummary {
  person: PersonFromDB | null;
  siteConfig: SiteConfig | null;
  projects: Project[];
  highlights: Highlight[];
  achievements: Achievement[];
}

export function projectToNavigation(project: Project): Project {
  return {
    id: project.id,
    title: project.title,
    description: project.description,
    tagline: project.tagline,
    image: project.image,
    icon: project.icon,
    url: project.url,
    year: project.year,
    status: project.status,
    featured: project.featured,
    public: project.public,
    priority: project.priority,
    collaborators: [],
  };
}
