import { createCollectionQuery } from "@/lib/state/create-collection-query";
import type { TimelineEntry } from "@/types";

import { fetchTimelineEntries } from "../lib/timeline";
import { useTimelineStore } from "../store/timeline-store";

interface TimelineFilters {
  limit?: number;
}

const query = createCollectionQuery<TimelineEntry, TimelineFilters>({
  resource: "timeline",
  fetcher: fetchTimelineEntries,
  store: useTimelineStore,
});

export const timelineQueryKeys = query.queryKeys;
export const useTimelineQuery = query.useCollectionQuery;
export const useRefetchTimeline = query.useRefetchCollection;
