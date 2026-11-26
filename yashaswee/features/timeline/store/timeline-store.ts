import { createCollectionStore } from "@/lib/state/create-collection-store";
import type { TimelineEntry } from "@/types";

export const useTimelineStore =
  createCollectionStore<TimelineEntry>("timeline");
