/**
 * Seed Audio Config
 */

import { AUDIO_SOUNDS } from "../data/audio";
import { supabase, logResult } from "../../../scripts/utils";

async function seedAudio() {
  console.log("[SEED] Seeding audio config...");

  const audioToInsert = Object.values(AUDIO_SOUNDS).map((audio) => ({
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
    throw error;
  }

  return data;
}

export { seedAudio };
