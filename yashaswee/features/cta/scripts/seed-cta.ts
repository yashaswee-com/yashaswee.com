/**
 * Seed CTA
 */

import { createLogger } from "@/lib/logger";

import { supabase, logResult } from "../../../scripts/utils";

const logger = createLogger({ module: "features/cta/scripts/seed-cta" });

// CTA data without JSX
const CTA_DATA = {
  title: "Download Resume",
  description:
    "Download my resume to learn more about my experience and skills",
  buttonText: "Download Resume",
  buttonUrl:
    "https://drive.google.com/drive/folders/1an6MOTzWrWadL2qJhm_nP0yBu7q-O16W?usp=sharing",
  items: ["Experience", "Projects", "Achievements", "Skills", "Education"],
};

async function seedCta() {
  logger.info("[SEED] Seeding CTA...");

  // Delete existing CTA (there should only be one)
  await supabase.from("cta").delete().neq("id", "");

  const ctaData = {
    title: CTA_DATA.title || null,
    description: CTA_DATA.description || null,
    button_text: CTA_DATA.buttonText || null,
    button_url: CTA_DATA.buttonUrl || null,
    items: CTA_DATA.items || null,
  };

  const { data, error } = await supabase.from("cta").insert(ctaData).select();

  logResult("cta", !error, 1, error);

  if (error) {
    logger.error({ err: error }, "Error details:");
    throw error;
  }

  return data;
}

export { seedCta };
