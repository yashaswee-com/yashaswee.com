/**
 * Seed Audio Config
 */

import { createLogger } from "@/lib/logger";

import { AUDIO_SOUNDS } from "../data/audio";
import { supabase, logResult } from "../../../scripts/utils";

const logger = createLogger({ module: "features/audio/scripts/seed-audio" });

async function seedAudio() {
  logger.info("[SEED] Seeding audio config...");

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
    logger.error({ err: error }, "Error details:");
    throw error;
  }

  return data;
}

export { seedAudio };
