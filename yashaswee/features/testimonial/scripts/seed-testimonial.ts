/**
 * Seed Testimonials
 */

import { TESTIMONIALS } from "../data/testimonial";
import { supabase, logResult } from "../../../scripts/utils";

async function seedTestimonial() {
  console.log("[SEED] Seeding testimonials...");

  const testimonialsToInsert = TESTIMONIALS.map((testimonial) => ({
    // Don't include id - let database generate UUID
    name: testimonial.name,
    role: testimonial.role,
    content: testimonial.content,
    rating: testimonial.rating || null,
    image: testimonial.image,
    type: testimonial.type || null,
    profile: testimonial.profile || null,
    public: testimonial.public ?? true,
    featured: testimonial.featured ?? false,
    priority: testimonial.priority ?? 0,
  }));

  // Delete existing testimonials to avoid duplicates
  await supabase.from("testimonials").delete().neq("id", "");

  const { data, error } = await supabase
    .from("testimonials")
    .insert(testimonialsToInsert)
    .select();

  logResult("testimonials", !error, testimonialsToInsert.length, error);

  if (error) {
    console.error("Error details:", error);
    process.exit(1);
  }

  return data;
}

// Run if executed directly
if (require.main === module) {
  seedTestimonial()
    .then(() => {
      console.log("[OK] Testimonials seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedTestimonial };
