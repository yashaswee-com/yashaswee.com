/**
 * Seed Positions of Responsibility
 */

import { createLogger } from "@/lib/logger";

import { POSITIONS_OF_RESPONSIBILITY } from "../data/position-of-responsibility";
import {
  supabase,
  getOrCreateOrganization,
  logResult,
} from "../../../scripts/utils";

const logger = createLogger({
  module: "features/position-of-responsibility/scripts/seed-positions",
});

async function seedPositions() {
  logger.info("[SEED] Seeding positions of responsibility...");

  const positionsToInsert = await Promise.all(
    POSITIONS_OF_RESPONSIBILITY.map(async (position) => {
      // Get or create organization
      const organizationId = await getOrCreateOrganization(
        position.organization,
        position.logo || undefined
      );

      return {
        // Don't include id - let database generate UUID
        title: position.title,
        description: position.description,
        content: position.content,
        image: position.image,
        author: position.author,
        role: position.role,
        organization_id: organizationId,
        organization: position.organization,
        logo: position.logo || null,
        public: position.public ?? true,
        featured: position.featured ?? false,
        priority: position.priority ?? 0,
      };
    })
  );

  // Delete existing positions and metrics to avoid duplicates
  const [{ error: relationDeleteError }, { error: positionDeleteError }] =
    await Promise.all([
      supabase.from("position_metrics").delete().neq("position_id", ""),
      supabase.from("positions_of_responsibility").delete().neq("id", ""),
    ]);
  if (relationDeleteError) throw relationDeleteError;
  if (positionDeleteError) throw positionDeleteError;

  const { data: positionsData, error: positionsError } = await supabase
    .from("positions_of_responsibility")
    .insert(positionsToInsert)
    .select();

  // Create a map from original index to generated UUID
  const positionIdMap = new Map<number, string>();
  if (positionsData) {
    POSITIONS_OF_RESPONSIBILITY.forEach((_, index) => {
      if (positionsData[index]) {
        positionIdMap.set(index, positionsData[index].id);
      }
    });
  }

  if (positionsError) {
    logResult("positions_of_responsibility", false, 0, positionsError);
    throw positionsError;
  }

  logResult("positions_of_responsibility", true, positionsToInsert.length);

  // Now handle metrics
  for (
    let positionIndex = 0;
    positionIndex < POSITIONS_OF_RESPONSIBILITY.length;
    positionIndex++
  ) {
    const position = POSITIONS_OF_RESPONSIBILITY[positionIndex];
    const positionUuid = positionIdMap.get(positionIndex);
    if (!positionUuid) continue;

    for (const metric of position.metrics || []) {
      // Create metric
      const { data: metricData, error: metricError } = await supabase
        .from("metrics")
        .insert({
          value: metric.value,
          unit: metric.unit,
          label: metric.label,
          description: metric.description || null,
        })
        .select("id")
        .single();

      if (metricError) {
        logger.error(
          { err: metricError },
          `Error creating metric for position ${position.title}:`
        );
        continue;
      }

      // Link metric to position
      if (metricData) {
        const { error } = await supabase.from("position_metrics").insert({
          position_id: positionUuid,
          metric_id: metricData.id,
        });
        if (error) throw error;
      }
    }
  }

  logger.info("[OK] Position metrics created");

  return positionsData;
}

export { seedPositions };
