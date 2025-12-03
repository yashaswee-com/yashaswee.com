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
    process.exit(1);
  }

  return data;
}

// Run if executed directly
if (require.main === module) {
  seedFaq()
    .then(() => {
      console.log("[OK] FAQs seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedFaq };
