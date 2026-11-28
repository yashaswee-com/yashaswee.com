/**
 * Constants Data Fetching
 * Fetches person, site config, and site sections from Supabase database
 */

import {
  createBrowserClient,
  createServerClient,
  isSupabaseBrowserConfigured,
  isSupabaseServerConfigured,
} from "@/lib/supabase";
import type { AppSupabaseClient } from "@/lib/data-access/supabase-repository";
import { DataAccessError } from "@/lib/data-access/supabase-repository";
import type { SiteConfig } from "@/types";
import type { Database } from "@/types/supabase";

type PersonRow = Database["public"]["Tables"]["person"]["Row"];
type SocialLinkRow = Database["public"]["Tables"]["social_links"]["Row"];
type SiteConfigRow = Database["public"]["Tables"]["site_config"]["Row"];
type SiteSectionRow = Database["public"]["Tables"]["site_sections"]["Row"];

type PersonWithLinks = PersonRow & { social_links: SocialLinkRow[] };
type SiteConfigWithSections = SiteConfigRow & {
  site_sections: SiteSectionRow[];
};

/**
 * Person type from database (with platform string instead of icon)
 * Fields are optional to match database nullable fields
 */
export type PersonFromDB = {
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
  bio?: string;
  image?: string;
  designation?: string;
  department?: string;
  university?: string;
  location?: string;
  featuredImage?: string;
  socialLinks: Array<{
    platform: string;
    href: string;
    label: string;
    description?: string;
  }>;
};

/**
 * Transform database row to Person type
 * Note: Icons are not included here as JSX cannot be in server components.
 * Icons should be mapped in the client component using the platform string.
 */
function transformPerson(
  person: PersonRow,
  socialLinks: SocialLinkRow[]
): PersonFromDB {
  return {
    firstName: person.first_name,
    lastName: person.last_name,
    fullName: person.full_name,
    email: person.email,
    phone: person.phone ?? undefined,
    address: person.address ?? undefined,
    city: person.city ?? undefined,
    state: person.state ?? undefined,
    zip: person.zip ?? undefined,
    country: person.country ?? undefined,
    bio: person.bio ?? undefined,
    image: person.image ?? undefined,
    designation: person.designation ?? undefined,
    department: person.department ?? undefined,
    university: person.university ?? undefined,
    location: person.location ?? undefined,
    featuredImage: person.featured_image ?? undefined,
    socialLinks: socialLinks
      .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
      .map((link) => ({
        platform: link.platform,
        href: link.href,
        label: link.label,
        description: link.description ?? undefined,
      })),
  };
}

/**
 * Transform database rows to SiteConfig type
 * Note: Icons are not included here as JSX cannot be in server components.
 * Icons should be handled in client components.
 */
function transformSiteConfig(
  siteConfig: SiteConfigRow,
  sections: SiteSectionRow[]
): SiteConfig {
  // Build section config from database sections
  const sectionConfig: SiteConfig["section"] = {} as SiteConfig["section"];

  sections.forEach((section) => {
    const config = section.config as Record<string, unknown> | null;
    // Remove icon from config if present, as JSX cannot be in server components
    if (config) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { icon, ...restConfig } = config;
      sectionConfig[section.section_key as keyof SiteConfig["section"]] = {
        title: section.title ?? "",
        description: section.description ?? "",
        // Icon will be handled in client components
        ...restConfig,
      } as SiteConfig["section"][keyof SiteConfig["section"]];
    } else {
      sectionConfig[section.section_key as keyof SiteConfig["section"]] = {
        title: section.title ?? "",
        description: section.description ?? "",
      } as SiteConfig["section"][keyof SiteConfig["section"]];
    }
  });

  return {
    name: siteConfig.name,
    description: siteConfig.description ?? "",
    url: siteConfig.url ?? "",
    image: siteConfig.image ?? "",
    section: sectionConfig,
  };
}

/**
 * Fetch person and site config from Supabase (client-side)
 * @returns Object with person and site config
 * Note: Person.socialLinks will have platform string instead of icon (JSX)
 */
export async function fetchConstants(): Promise<{
  person: PersonFromDB | null;
  siteConfig: SiteConfig | null;
}> {
  if (!isSupabaseBrowserConfigured()) {
    return { person: null, siteConfig: null };
  }
  return loadConstants(createBrowserClient());
}

/**
 * Fetch person and site config from Supabase (server-side)
 * Uses service role key for admin access
 * @returns Object with person and site config
 * Note: Person.socialLinks will have platform string instead of icon (JSX)
 */
export async function fetchConstantsServer(): Promise<{
  person: PersonFromDB | null;
  siteConfig: SiteConfig | null;
}> {
  if (!isSupabaseServerConfigured()) {
    return { person: null, siteConfig: null };
  }
  return loadConstants(createServerClient());
}

async function loadConstants(client: AppSupabaseClient) {
  const [personResult, siteResult] = await Promise.all([
    client
      .from("person")
      .select("*, social_links (*)")
      .returns<PersonWithLinks[]>()
      .limit(1)
      .single(),
    client
      .from("site_config")
      .select("*, site_sections (*)")
      .returns<SiteConfigWithSections[]>()
      .limit(1)
      .single(),
  ]);

  if (personResult.error) {
    throw new DataAccessError("person", personResult.error);
  }
  if (siteResult.error) {
    throw new DataAccessError("site configuration", siteResult.error);
  }

  const person = personResult.data;
  const siteConfig = siteResult.data;

  return {
    person: person ? transformPerson(person, person.social_links) : null,
    siteConfig: siteConfig
      ? transformSiteConfig(siteConfig, siteConfig.site_sections ?? [])
      : null,
  };
}
