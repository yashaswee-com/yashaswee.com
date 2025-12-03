/**
 * Seed Timeline
 */

import { TIMELINE_ITEMS } from "../data/timeline";
import { supabase, logResult } from "../../../scripts/utils";

async function seedTimeline() {
  console.log("[SEED] Seeding timeline...");

  // First, create buttons if they exist
  const buttonMap = new Map<string, string>(); // url+text -> id

  for (const item of TIMELINE_ITEMS) {
    if (item.button) {
      const key = `${item.button.url}-${item.button.text}`;
      if (!buttonMap.has(key)) {
        // Check if exists
        const { data: existing } = await supabase
          .from("timeline_buttons")
          .select("id")
          .eq("url", item.button.url)
          .eq("text", item.button.text)
          .single();

        if (existing) {
          buttonMap.set(key, existing.id);
        } else {
          // Create new
          const { data: newButton, error } = await supabase
            .from("timeline_buttons")
            .insert({
              url: item.button.url,
              text: item.button.text,
            })
            .select("id")
            .single();

          if (error) {
            console.error(`Error creating button:`, error);
            continue;
          }

          if (newButton) {
            buttonMap.set(key, newButton.id);
          }
        }
      }
    }
  }

  // Now insert timeline entries
  const timelineToInsert = TIMELINE_ITEMS.map((item) => {
    const buttonKey = item.button
      ? `${item.button.url}-${item.button.text}`
      : null;
    const buttonId = buttonKey ? buttonMap.get(buttonKey) || null : null;

    return {
      version: item.version,
      date: item.date,
      title: item.title,
      description: item.description,
      items: item.items || null,
      image: item.image || null,
      button_id: buttonId,
    };
  });

  // Timeline doesn't have a unique constraint on version, so we'll use insert with conflict handling
  // First delete existing entries
  await supabase.from("timeline").delete().neq("id", "");

  const { data, error } = await supabase
    .from("timeline")
    .insert(timelineToInsert)
    .select();

  logResult("timeline", !error, timelineToInsert.length, error);

  if (error) {
    console.error("Error details:", error);
    process.exit(1);
  }

  console.log(`[OK] Created ${buttonMap.size} timeline buttons`);

  return data;
}

// Run if executed directly
if (require.main === module) {
  seedTimeline()
    .then(() => {
      console.log("[OK] Timeline seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedTimeline };
