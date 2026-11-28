/**
 * Seed Footer
 */

import { brand } from "@/lib/config";
import { createLogger } from "@/lib/logger";

import { supabase, logResult } from "../../../scripts/utils";

const logger = createLogger({ module: "features/footer/scripts/seed-footer" });

// Footer data without JSX
const FOOTER_SECTIONS_DATA = [
  {
    title: "Sections",
    links: [
      { name: "Home", href: "#hero" },
      { name: "About", href: "#about" },
      { name: "Projects", href: "#projects" },
      { name: "Achievements", href: "#achievements" },
      { name: "Timeline", href: "#timeline" },
      { name: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Socials",
    links: [
      { name: "LinkedIn", href: brand.linkedin },
      { name: "GitHub", href: brand.github },
      { name: "Medium", href: brand.medium },
      { name: "Email", href: `mailto:${brand.email}` },
      { name: "Phone", href: `tel:${brand.phone}` },
    ],
  },
];

async function seedFooter() {
  logger.info("[SEED] Seeding footer...");

  // Delete existing footer sections and links
  await supabase.from("footer_links").delete().neq("id", "");
  await supabase.from("footer_sections").delete().neq("id", "");

  const sectionsToInsert = FOOTER_SECTIONS_DATA.map(
    (section, sectionIndex) => ({
      title: section.title,
      display_order: sectionIndex,
    })
  );

  const { data: sectionsData, error: sectionsError } = await supabase
    .from("footer_sections")
    .insert(sectionsToInsert)
    .select();

  if (sectionsError) {
    logResult("footer_sections", false, 0, sectionsError);
    throw sectionsError;
  }

  logResult("footer_sections", true, sectionsToInsert.length);

  // Now insert links for each section
  for (let i = 0; i < FOOTER_SECTIONS_DATA.length; i++) {
    const section = FOOTER_SECTIONS_DATA[i];
    const sectionData = sectionsData?.[i];

    if (!sectionData) continue;

    const linksToInsert = section.links.map((link, linkIndex) => ({
      footer_section_id: sectionData.id,
      name: link.name,
      href: link.href,
      display_order: linkIndex,
    }));

    // Delete existing links for this section
    await supabase
      .from("footer_links")
      .delete()
      .eq("footer_section_id", sectionData.id);

    const { error: linksError } = await supabase
      .from("footer_links")
      .insert(linksToInsert);

    if (linksError) {
      logger.error(
        { err: linksError },
        `Error seeding links for section ${section.title}:`
      );
    } else {
      logger.info(
        `[OK] Seeded ${linksToInsert.length} links for ${section.title}`
      );
    }
  }

  return sectionsData;
}

export { seedFooter };
