/**
 * Seed Person and Site Config
 */

import type { Database } from "@/types/supabase";

import { supabase, logResult } from "../../../scripts/utils";
import { PROFILE_DATA, SITE_DATA } from "../../../scripts/constants-data";

async function seedConstants() {
  console.log("[SEED] Seeding person and site config...");

  // Seed Person
  const personData = {
    first_name: PROFILE_DATA.firstName,
    last_name: PROFILE_DATA.lastName,
    full_name: PROFILE_DATA.fullName,
    email: PROFILE_DATA.email,
    phone: PROFILE_DATA.phone,
    address: PROFILE_DATA.address,
    city: PROFILE_DATA.city,
    state: PROFILE_DATA.state,
    zip: PROFILE_DATA.zip,
    country: PROFILE_DATA.country,
    bio: PROFILE_DATA.bio,
    image: PROFILE_DATA.image,
    designation: PROFILE_DATA.designation,
    department: PROFILE_DATA.department,
    university: PROFILE_DATA.university,
    location: PROFILE_DATA.location,
    featured_image: PROFILE_DATA.featuredImage,
  };

  const { data: person, error: personError } = await supabase
    .from("person")
    .upsert(personData, {
      onConflict: "email",
      ignoreDuplicates: false,
    })
    .select()
    .single();

  if (personError) {
    logResult("person", false, 0, personError);
    throw personError;
  }

  logResult("person", true, 1);

  // Seed Social Links
  if (person && PROFILE_DATA.socialLinks) {
    const socialLinksToInsert = PROFILE_DATA.socialLinks.map((link, index) => {
      // Map React icon component to platform string
      let platform = "website";
      const href = link.href.toLowerCase();
      if (href.includes("linkedin")) platform = "linkedin";
      else if (href.includes("github")) platform = "github";
      else if (href.includes("mailto")) platform = "email";
      else if (href.includes("tel:")) platform = "phone";
      else if (href.includes("medium")) platform = "medium";
      else if (href.includes("yashaswee.in") || href.includes("classing.in"))
        platform = "website";

      return {
        person_id: person.id,
        platform:
          platform as Database["public"]["Tables"]["social_links"]["Insert"]["platform"],
        href: link.href,
        label: link.label,
        description: link.description || null,
        display_order: index,
      };
    });

    // Delete existing social links for this person
    await supabase.from("social_links").delete().eq("person_id", person.id);

    const { error: socialError } = await supabase
      .from("social_links")
      .insert(socialLinksToInsert);

    if (socialError) {
      console.error("Error seeding social links:", socialError);
    } else {
      console.log(`[OK] Seeded ${socialLinksToInsert.length} social links`);
    }
  }

  // Seed Site Config
  const siteConfigData = {
    name: SITE_DATA.name,
    description: SITE_DATA.description,
    url: SITE_DATA.url,
    image: SITE_DATA.image,
  };

  const { data: siteConfig, error: siteError } = await supabase
    .from("site_config")
    .upsert(siteConfigData, {
      onConflict: "id",
      ignoreDuplicates: false,
    })
    .select()
    .single();

  if (siteError) {
    logResult("site_config", false, 0, siteError);
    throw siteError;
  }

  logResult("site_config", true, 1);

  // Seed Site Sections
  if (siteConfig && SITE_DATA.section) {
    const sectionsToInsert = Object.entries(SITE_DATA.section).map(
      ([key, section]) => {
        const sectionConfig = section as typeof section & {
          link?: unknown;
          buttons?: unknown;
        };
        return {
          site_config_id: siteConfig.id,
          section_key: key,
          title: section.title || null,
          description: section.description || null,
          config: {
            icon: null, // React components can't be stored, would need serialization
            link: sectionConfig.link || null,
            buttons: sectionConfig.buttons || null,
          },
        };
      }
    );

    // Delete existing sections
    await supabase
      .from("site_sections")
      .delete()
      .eq("site_config_id", siteConfig.id);

    const { error: sectionsError } = await supabase
      .from("site_sections")
      .insert(sectionsToInsert);

    if (sectionsError) {
      console.error("Error seeding site sections:", sectionsError);
    } else {
      console.log(`[OK] Seeded ${sectionsToInsert.length} site sections`);
    }
  }

  return { person, siteConfig };
}

// Run if executed directly
if (require.main === module) {
  seedConstants()
    .then(() => {
      console.log("[OK] Constants seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedConstants };
