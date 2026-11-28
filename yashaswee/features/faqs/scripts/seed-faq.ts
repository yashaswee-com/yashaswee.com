/**
 * Seed FAQs
 */

import { FAQS } from "../data/faq";
import { supabase, logResult } from "../../../scripts/utils";

async function seedFaq() {
  console.log("[SEED] Seeding FAQs...");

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
    console.error("Error details:", error);
    throw error;
  }

  return data;
}

export { seedFaq };
