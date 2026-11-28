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
import type { SiteConfig } from "@/types";
import type { Database } from "@/types/supabase";

type PersonRow = Database["public"]["Tables"]["person"]["Row"];
type SocialLinkRow = Database["public"]["Tables"]["social_links"]["Row"];
type SiteConfigRow = Database["public"]["Tables"]["site_config"]["Row"];
type SiteSectionRow = Database["public"]["Tables"]["site_sections"]["Row"];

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

  try {
    const client = createBrowserClient();
    // Fetch person (assuming single person record)
    const { data: personData, error: personError } = await client
      .from("person")
      .select("*")
      .limit(1)
      .single();

    if (personError) {
      console.error("Error fetching person:", personError);
      return { person: null, siteConfig: null };
    }

    if (!personData) {
      return { person: null, siteConfig: null };
    }

    const personRow = personData as PersonRow;
    const personId = personRow.id;
    if (!personId) {
      return { person: null, siteConfig: null };
    }

    // Fetch social links for the person
    const { data: socialLinks, error: socialError } = await client
      .from("social_links")
      .select("*")
      .eq("person_id", personId)
      .order("display_order", { ascending: true });

    if (socialError) {
      console.error("Error fetching social links:", socialError);
    }

    // Fetch site config (assuming single site config record)
    const { data: siteConfigData, error: siteError } = await client
      .from("site_config")
      .select("*")
      .limit(1)
      .single();

    if (siteError) {
      console.error("Error fetching site config:", siteError);
      return {
        person: transformPerson(personData, socialLinks ?? []),
        siteConfig: null,
      };
    }

    if (!siteConfigData) {
      return {
        person: transformPerson(personData as PersonRow, socialLinks ?? []),
        siteConfig: null,
      };
    }

    const siteConfigId = (siteConfigData as SiteConfigRow).id;
    if (!siteConfigId) {
      return {
        person: transformPerson(personData as PersonRow, socialLinks ?? []),
        siteConfig: null,
      };
    }

    // Fetch site sections
    const { data: sections, error: sectionsError } = await client
      .from("site_sections")
      .select("*")
      .eq("site_config_id", siteConfigId);

    if (sectionsError) {
      console.error("Error fetching site sections:", sectionsError);
    }

    return {
      person: transformPerson(personData, socialLinks ?? []),
      siteConfig: transformSiteConfig(siteConfigData, sections ?? []),
    };
  } catch (error) {
    console.error("Error fetching constants:", error);
    return { person: null, siteConfig: null };
  }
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

  try {
    const serverClient = createServerClient();

    // Fetch person (assuming single person record)
    const { data: personData, error: personError } = await serverClient
      .from("person")
      .select("*")
      .limit(1)
      .single();

    if (personError) {
      console.error("Error fetching person (server):", personError);
      return { person: null, siteConfig: null };
    }

    if (!personData) {
      return { person: null, siteConfig: null };
    }

    const personId = (personData as PersonRow).id;
    if (!personId) {
      return { person: null, siteConfig: null };
    }

    // Fetch social links for the person
    const { data: socialLinks, error: socialError } = await serverClient
      .from("social_links")
      .select("*")
      .eq("person_id", personId)
      .order("display_order", { ascending: true });

    if (socialError) {
      console.error("Error fetching social links (server):", socialError);
    }

    // Fetch site config (assuming single site config record)
    const { data: siteConfigData, error: siteError } = await serverClient
      .from("site_config")
      .select("*")
      .limit(1)
      .single();

    if (siteError) {
      console.error("Error fetching site config (server):", siteError);
      return {
        person: transformPerson(personData, socialLinks ?? []),
        siteConfig: null,
      };
    }

    if (!siteConfigData) {
      return {
        person: transformPerson(personData as PersonRow, socialLinks ?? []),
        siteConfig: null,
      };
    }

    const siteConfigId = (siteConfigData as SiteConfigRow).id;
    if (!siteConfigId) {
      return {
        person: transformPerson(personData as PersonRow, socialLinks ?? []),
        siteConfig: null,
      };
    }

    // Fetch site sections
    const { data: sections, error: sectionsError } = await serverClient
      .from("site_sections")
      .select("*")
      .eq("site_config_id", siteConfigId);

    if (sectionsError) {
      console.error("Error fetching site sections (server):", sectionsError);
    }

    return {
      person: transformPerson(personData as PersonRow, socialLinks ?? []),
      siteConfig: transformSiteConfig(
        siteConfigData as SiteConfigRow,
        sections ?? []
      ),
    };
  } catch (error) {
    console.error("Error fetching constants (server):", error);
    return { person: null, siteConfig: null };
  }
}
