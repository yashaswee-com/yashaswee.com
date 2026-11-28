/**
 * Audio Data Fetching
 * Fetches audio configurations from Supabase database
 */

import { createBrowserClient, createServerClient } from "@/lib/supabase";
import { DataAccessError } from "@/lib/data-access/supabase-repository";
import type { AudioConfig } from "@/features/audio";
import type { Database } from "@/types/supabase";

type AudioConfigRow = Database["public"]["Tables"]["audio_config"]["Row"];

/**
 * Transform database row to AudioConfig type
 */
function transformAudioConfig(row: AudioConfigRow): AudioConfig {
  return {
    name: row.name,
    data: row.data,
    duration: row.duration ?? undefined,
    volume: row.volume ?? undefined,
    loop: row.loop ?? false,
    preload: row.preload ?? true,
  };
}

/**
 * Fetch audio configurations from Supabase (client-side)
 * @returns Record of audio configs keyed by name
 */
export async function fetchAudio(): Promise<Record<string, AudioConfig>> {
  return loadAudio(createBrowserClient());
}

/**
 * Fetch audio configurations from Supabase (server-side)
 * Uses service role key for admin access
 * @returns Record of audio configs keyed by name
 */
export async function fetchAudioServer(): Promise<Record<string, AudioConfig>> {
  return loadAudio(createServerClient());
}

async function loadAudio(client: ReturnType<typeof createBrowserClient>) {
  const { data, error } = await client
    .from("audio_config")
    .select("*")
    .returns<AudioConfigRow[]>();

  if (error) {
    throw new DataAccessError("audio configuration", error);
  }

  return Object.fromEntries(
    (data ?? []).map((row) => [row.name, transformAudioConfig(row)])
  );
}
