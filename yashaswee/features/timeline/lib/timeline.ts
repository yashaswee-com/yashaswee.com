/**
 * Timeline Data Fetching
 * Fetches timeline entries from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { TimelineEntry, TimelineButton } from "@/types";
import type { Database } from "@/types/supabase";

type TimelineRow = Database["public"]["Tables"]["timeline"]["Row"];

/**
 * Transform database row to TimelineEntry type
 */
async function transformTimelineEntry(
  row: TimelineRow
): Promise<TimelineEntry> {
  // Fetch button if button_id exists
  let button: TimelineButton | undefined = undefined;
  if (row.button_id) {
    const { data: buttonData } = await supabase
      .from("timeline_buttons")
      .select("*")
      .eq("id", row.button_id)
      .single();

    if (buttonData) {
      button = {
        url: buttonData.url ?? "",
        text: buttonData.text ?? "",
      };
    }
  }

  return {
    version: row.version ?? "",
    date: row.date ?? "",
    title: row.title ?? "",
    description: row.description ?? "",
    items: row.items ?? undefined,
    image: row.image ?? undefined,
    button,
  };
}

/**
 * Fetch all timeline entries from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of timeline entries
 */
export async function fetchTimelineEntries(options?: {
  limit?: number;
}): Promise<TimelineEntry[]> {
  try {
    let query = supabase
      .from("timeline")
      .select("*")
      .order("created_at", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching timeline entries:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    // Transform each timeline entry (including fetching buttons)
    const entries = await Promise.all(
      data.map((row) => transformTimelineEntry(row))
    );

    return entries;
  } catch (error) {
    console.error("Error fetching timeline entries:", error);
    return [];
  }
}

/**
 * Fetch all timeline entries from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of timeline entries
 */
export async function fetchTimelineEntriesServer(options?: {
  limit?: number;
}): Promise<TimelineEntry[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("timeline")
      .select("*")
      .order("created_at", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching timeline entries (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    // Transform each timeline entry (including fetching buttons)
    const entries = await Promise.all(
      data.map(async (row) => {
        let button: TimelineButton | undefined = undefined;
        if (row.button_id) {
          const { data: buttonData } = await serverClient
            .from("timeline_buttons")
            .select("*")
            .eq("id", row.button_id)
            .single();

          if (buttonData) {
            button = {
              url: buttonData.url ?? "",
              text: buttonData.text ?? "",
            };
          }
        }

        return {
          version: row.version ?? "",
          date: row.date ?? "",
          title: row.title ?? "",
          description: row.description ?? "",
          items: row.items ?? undefined,
          image: row.image ?? undefined,
          button,
        };
      })
    );

    return entries;
  } catch (error) {
    console.error("Error fetching timeline entries (server):", error);
    return [];
  }
}
