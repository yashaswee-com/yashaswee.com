/**
 * Seed Audio Config
 */

import { AUDIO_SOUNDS } from "../data/audio";
import { supabase, logResult } from "../../../scripts/utils";

async function seedAudio() {
  console.log("[SEED] Seeding audio config...");

  const audioToInsert = Object.entries(AUDIO_SOUNDS).map(([key, audio]) => ({
    name: audio.name,
    data: audio.data,
    duration: audio.duration || null,
    volume: audio.volume || null,
    loop: audio.loop || false,
    preload: audio.preload !== false,
  }));

  const { data, error } = await supabase
    .from("audio_config")
    .upsert(audioToInsert, {
      onConflict: "name",
      ignoreDuplicates: false,
    })
    .select();

  logResult("audio_config", !error, audioToInsert.length, error);

  if (error) {
    console.error("Error details:", error);
    process.exit(1);
  }

  return data;
}

// Run if executed directly
if (require.main === module) {
  seedAudio()
    .then(() => {
      console.log("[OK] Audio config seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("[ERROR] Fatal error:", error);
      process.exit(1);
    });
}

export { seedAudio };
