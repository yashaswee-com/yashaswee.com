export interface NavigationProject {
  id: string;
  title: string;
  description: string;
  tagline: string;
  image: string;
  icon?: string;
  url?: string;
  status?: string;
  featured: boolean;
}

export interface NavigationHighlight {
  id: string;
  title: string;
  description: string;
  image: string;
  url: string;
  featured: boolean;
}

export interface NavigationAchievement {
  id: string;
  title: string;
  description: string;
  image?: string;
  url?: string;
  featured: boolean;
}

export interface NavigationPerson {
  fullName: string;
  image?: string;
  socialLinks: Array<{
    platform: string;
    href: string;
    label: string;
    description?: string;
  }>;
}

export interface NavigationSite {
  url: string;
}

export type ResourceState<Item> =
  | { status: "available"; items: Item[] }
  | { status: "disabled"; items: Item[] }
  | { status: "error"; items: Item[]; message: string };

export interface PortfolioNavigationSummary {
  person: ResourceState<NavigationPerson>;
  site: ResourceState<NavigationSite>;
  projects: ResourceState<NavigationProject>;
  highlights: ResourceState<NavigationHighlight>;
  achievements: ResourceState<NavigationAchievement>;
}

function record(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new TypeError("Expected an object");
  }
  return value as Record<string, unknown>;
}

function array(value: unknown): unknown[] {
  if (!Array.isArray(value)) {
    throw new TypeError("Expected an array");
  }
  return value;
}

function string(value: unknown, optional = false): string | undefined {
  if (optional && value === undefined) return undefined;
  if (typeof value !== "string") throw new TypeError("Expected a string");
  return value;
}

function boolean(value: unknown): boolean {
  if (typeof value !== "boolean") throw new TypeError("Expected a boolean");
  return value;
}

function decodeResource<Item>(
  value: unknown,
  decodeItem: (value: unknown) => Item
): ResourceState<Item> {
  const result = record(value);
  const status = result.status;
  const items = array(result.items).map(decodeItem);

  if (status === "available" || status === "disabled") {
    return { status, items };
  }
  if (status === "error") {
    return {
      status,
      items,
      message: string(result.message) ?? "Unknown error",
    };
  }
  throw new TypeError("Invalid resource status");
}

export function decodePortfolioNavigation(
  value: unknown
): PortfolioNavigationSummary {
  const data = record(value);
  return {
    person: decodeResource(data.person, (item) => {
      const person = record(item);
      return {
        fullName: string(person.fullName)!,
        image: string(person.image, true),
        socialLinks: array(person.socialLinks).map((linkValue) => {
          const link = record(linkValue);
          return {
            platform: string(link.platform)!,
            href: string(link.href)!,
            label: string(link.label)!,
            description: string(link.description, true),
          };
        }),
      };
    }),
    site: decodeResource(data.site, (item) => ({
      url: string(record(item).url)!,
    })),
    projects: decodeResource(data.projects, (item) => {
      const project = record(item);
      return {
        id: string(project.id)!,
        title: string(project.title)!,
        description: string(project.description)!,
        tagline: string(project.tagline)!,
        image: string(project.image)!,
        icon: string(project.icon, true),
        url: string(project.url, true),
        status: string(project.status, true),
        featured: boolean(project.featured),
      };
    }),
    highlights: decodeResource(data.highlights, (item) => {
      const highlight = record(item);
      return {
        id: string(highlight.id)!,
        title: string(highlight.title)!,
        description: string(highlight.description)!,
        image: string(highlight.image)!,
        url: string(highlight.url)!,
        featured: boolean(highlight.featured),
      };
    }),
    achievements: decodeResource(data.achievements, (item) => {
      const achievement = record(item);
      return {
        id: string(achievement.id)!,
        title: string(achievement.title)!,
        description: string(achievement.description)!,
        image: string(achievement.image, true),
        url: string(achievement.url, true),
        featured: boolean(achievement.featured),
      };
    }),
  };
}
