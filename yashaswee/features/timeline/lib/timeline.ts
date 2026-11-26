import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { TimelineEntry } from "@/types";
import type { Database } from "@/types/supabase";

type TimelineRow = Database["public"]["Tables"]["timeline"]["Row"];
type TimelineButtonRow =
  Database["public"]["Tables"]["timeline_buttons"]["Row"];
type TimelineWithButton = TimelineRow & {
  timeline_buttons: TimelineButtonRow | null;
};

interface TimelineFilters {
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  TimelineWithButton,
  TimelineEntry,
  TimelineFilters
>({
  resource: "timeline",
  query: (client, options) => {
    let query = client
      .from("timeline")
      .select("*, timeline_buttons (*)")
      .order("created_at", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    return query.returns<TimelineWithButton[]>();
  },
  map: (row) => ({
    version: row.version,
    date: row.date,
    title: row.title,
    description: row.description,
    items: row.items ?? undefined,
    image: row.image ?? undefined,
    button: row.timeline_buttons
      ? {
          url: row.timeline_buttons.url,
          text: row.timeline_buttons.text,
        }
      : undefined,
  }),
});

export const fetchTimelineEntries = repository.browser;
export const fetchTimelineEntriesServer = repository.server;
