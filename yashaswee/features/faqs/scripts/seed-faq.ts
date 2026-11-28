/**
 * Seed FAQs
 */

import { createLogger } from "@/lib/logger";

import { FAQS } from "../data/faq";
import { supabase, logResult } from "../../../scripts/utils";

const logger = createLogger({ module: "features/faqs/scripts/seed-faq" });

async function seedFaq() {
  logger.info("[SEED] Seeding FAQs...");

  const faqsToInsert = FAQS.map((faq) => ({
    // Don't include id - let database generate UUID
    question: faq.question,
    answer: faq.answer,
  }));

  // Delete existing FAQs to avoid duplicates
  await supabase.from("faqs").delete().neq("id", "");

  const { data, error } = await supabase
    .from("faqs")
    .insert(faqsToInsert)
    .select();

  logResult("faqs", !error, faqsToInsert.length, error);

  if (error) {
    logger.error({ err: error }, "Error details:");
    throw error;
  }

  return data;
}

export { seedFaq };
