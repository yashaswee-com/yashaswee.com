/**
 * Seed Highlights
 */

import { createLogger } from "@/lib/logger";

import { HIGHLIGHTS } from "../data/highlights";
import { supabase, logResult } from "../../../scripts/utils";

const logger = createLogger({
  module: "features/highlights/scripts/seed-highlights",
});

async function seedHighlights() {
  logger.info("[SEED] Seeding highlights...");

  // Delete existing highlights to avoid duplicates
  const [{ error: relationDeleteError }, { error: highlightDeleteError }] =
    await Promise.all([
      supabase.from("highlight_related").delete().neq("highlight_id", ""),
      supabase.from("highlights").delete().neq("id", ""),
    ]);
  if (relationDeleteError) throw relationDeleteError;
  if (highlightDeleteError) throw highlightDeleteError;

  // First, insert highlights (without IDs - let DB generate UUIDs)
  const highlightsToInsert = HIGHLIGHTS.map((highlight) => ({
    title: highlight.title,
    description: highlight.description,
    image: highlight.image,
    url: highlight.url,
    public: highlight.public ?? true,
    featured: highlight.featured ?? false,
    priority: highlight.priority ?? 0,
  }));

  const { data: highlightsData, error: highlightsError } = await supabase
    .from("highlights")
    .insert(highlightsToInsert)
    .select();

  // Create a map from original index to generated UUID
  const highlightIdMap = new Map<number, string>();
  if (highlightsData) {
    HIGHLIGHTS.forEach((_, index) => {
      if (highlightsData[index]) {
        highlightIdMap.set(index, highlightsData[index].id);
      }
    });
  }

  if (highlightsError) {
    logResult("highlights", false, 0, highlightsError);
    throw highlightsError;
  }

  logResult("highlights", true, highlightsToInsert.length);

  // Now handle related people
  const relatedPeopleMap = new Map<string, string>(); // name -> id

  for (const highlight of HIGHLIGHTS) {
    for (const related of highlight.related || []) {
      if (!relatedPeopleMap.has(related.name)) {
        // Check if exists
        const { data: existing } = await supabase
          .from("related_people")
          .select("id")
          .eq("name", related.name)
          .single();

        if (existing) {
          relatedPeopleMap.set(related.name, existing.id);
        } else {
          // Create new
          const { data: newPerson, error } = await supabase
            .from("related_people")
            .insert({
              name: related.name,
              avatar: related.avatar || null,
              affiliation: related.affiliation || null,
            })
            .select("id")
            .single();

          if (error) {
            logger.error(
              { err: error },
              `Error creating related person ${related.name}:`
            );
            continue;
          }

          if (newPerson) {
            relatedPeopleMap.set(related.name, newPerson.id);
          }
        }
      }
    }
  }

  // Create highlight_related relationships
  for (let index = 0; index < HIGHLIGHTS.length; index++) {
    const highlight = HIGHLIGHTS[index];
    const highlightUuid = highlightIdMap.get(index);
    if (!highlightUuid) continue;

    for (const related of highlight.related || []) {
      const relatedPersonId = relatedPeopleMap.get(related.name);
      if (relatedPersonId) {
        const { error } = await supabase.from("highlight_related").insert({
          highlight_id: highlightUuid,
          related_person_id: relatedPersonId,
        });
        if (error) throw error;
      }
    }
  }

  logger.info(`[OK] Created ${relatedPeopleMap.size} related people`);
  logger.info("[OK] Highlight relationships created");

  return highlightsData;
}

export { seedHighlights };
