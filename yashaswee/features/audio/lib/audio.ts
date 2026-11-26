/**
 * Audio Data Fetching
 * Fetches audio configurations from Supabase database
 */

import { createBrowserClient, createServerClient } from "@/lib/supabase";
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
  try {
    const { data, error } = await createBrowserClient()
      .from("audio_config")
      .select("*")
      .returns<AudioConfigRow[]>();

    if (error) {
      console.error("Error fetching audio config:", error);
      return {};
    }

    if (!data || data.length === 0) {
      return {};
    }

    // Transform to record keyed by name
    const audioConfigs: Record<string, AudioConfig> = {};
    data.forEach((row) => {
      audioConfigs[row.name] = transformAudioConfig(row);
    });

    return audioConfigs;
  } catch (error) {
    console.error("Error fetching audio:", error);
    return {};
  }
}

/**
 * Fetch audio configurations from Supabase (server-side)
 * Uses service role key for admin access
 * @returns Record of audio configs keyed by name
 */
export async function fetchAudioServer(): Promise<Record<string, AudioConfig>> {
  try {
    const serverClient = createServerClient();

    const { data, error } = await serverClient
      .from("audio_config")
      .select("*")
      .returns<AudioConfigRow[]>();

    if (error) {
      console.error("Error fetching audio config (server):", error);
      return {};
    }

    if (!data || data.length === 0) {
      return {};
    }

    // Transform to record keyed by name
    const audioConfigs: Record<string, AudioConfig> = {};
    data.forEach((row) => {
      audioConfigs[row.name] = transformAudioConfig(row);
    });

    return audioConfigs;
  } catch (error) {
    console.error("Error fetching audio (server):", error);
    return {};
  }
}
