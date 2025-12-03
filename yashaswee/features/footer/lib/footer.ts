/**
 * Footer Data Fetching
 * Fetches footer sections and links from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { FooterSection } from "@/types";
import type { Database } from "@/types/supabase";

type FooterSectionRow = Database["public"]["Tables"]["footer_sections"]["Row"];
type FooterLinkRow = Database["public"]["Tables"]["footer_links"]["Row"];

/**
 * Transform database rows to FooterSection type
 */
function transformFooterSection(
  section: FooterSectionRow,
  links: FooterLinkRow[]
): FooterSection {
  return {
    title: section.title,
    links: links
      .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
      .map((link) => ({
        name: link.name,
        href: link.href,
        icon: undefined, // Icons are handled in the component
      })),
  };
}

/**
 * Fetch footer sections and links from Supabase (client-side)
 * @returns Array of footer sections with their links
 */
export async function fetchFooter(): Promise<FooterSection[]> {
  try {
    // Fetch all footer sections ordered by display_order
    const { data: sections, error: sectionsError } = await supabase
      .from("footer_sections")
      .select("*")
      .order("display_order", { ascending: true });

    if (sectionsError) {
      console.error("Error fetching footer sections:", sectionsError);
      return [];
    }

    if (!sections || sections.length === 0) {
      return [];
    }

    // Fetch all footer links
    const { data: links, error: linksError } = await supabase
      .from("footer_links")
      .select("*")
      .order("display_order", { ascending: true });

    if (linksError) {
      console.error("Error fetching footer links:", linksError);
      return (sections || []).map((section: FooterSectionRow) => ({
        title: section.title,
        links: [],
      }));
    }

    // Group links by section
    const linksBySection = new Map<string, FooterLinkRow[]>();
    (links || []).forEach((link: FooterLinkRow) => {
      const sectionId = link.footer_section_id;
      if (!linksBySection.has(sectionId)) {
        linksBySection.set(sectionId, []);
      }
      linksBySection.get(sectionId)?.push(link);
    });

    // Transform sections with their links
    return (sections || []).map((section: FooterSectionRow) =>
      transformFooterSection(section, linksBySection.get(section.id) ?? [])
    );
  } catch (error) {
    console.error("Error fetching footer:", error);
    return [];
  }
}

/**
 * Fetch footer sections and links from Supabase (server-side)
 * Uses service role key for admin access
 * @returns Array of footer sections with their links
 */
export async function fetchFooterServer(): Promise<FooterSection[]> {
  try {
    const serverClient = createServerClient();

    // Fetch all footer sections ordered by display_order
    const { data: sections, error: sectionsError } = await serverClient
      .from("footer_sections")
      .select("*")
      .order("display_order", { ascending: true });

    if (sectionsError) {
      console.error("Error fetching footer sections (server):", sectionsError);
      return [];
    }

    if (!sections || sections.length === 0) {
      return [];
    }

    // Fetch all footer links
    const { data: links, error: linksError } = await serverClient
      .from("footer_links")
      .select("*")
      .order("display_order", { ascending: true });

    if (linksError) {
      console.error("Error fetching footer links (server):", linksError);
      return (sections || []).map((section: FooterSectionRow) => ({
        title: section.title,
        links: [],
      }));
    }

    // Group links by section
    const linksBySection = new Map<string, FooterLinkRow[]>();
    (links || []).forEach((link: FooterLinkRow) => {
      const sectionId = link.footer_section_id;
      if (!linksBySection.has(sectionId)) {
        linksBySection.set(sectionId, []);
      }
      linksBySection.get(sectionId)?.push(link);
    });

    // Transform sections with their links
    return (sections || []).map((section: FooterSectionRow) =>
      transformFooterSection(section, linksBySection.get(section.id) ?? [])
    );
  } catch (error) {
    console.error("Error fetching footer (server):", error);
    return [];
  }
}
