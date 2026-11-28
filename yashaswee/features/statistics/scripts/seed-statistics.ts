/**
 * Seed Statistics
 */

import { createLogger } from "@/lib/logger";

import { STATISTICS } from "../data/statistics";
import { supabase, logResult } from "../../../scripts/utils";

const logger = createLogger({
  module: "features/statistics/scripts/seed-statistics",
});

async function seedStatistics() {
  logger.info("[SEED] Seeding statistics...");

  const statsToInsert = STATISTICS.map((stat) => ({
    // Don't include id - let database generate UUID
    value: stat.value,
    prefix: stat.prefix || null,
    unit: stat.unit,
    label: stat.label,
  }));

  // Delete existing statistics to avoid duplicates
  await supabase.from("statistics").delete().neq("id", "");

  const { data, error } = await supabase
    .from("statistics")
    .insert(statsToInsert)
    .select();

  logResult("statistics", !error, statsToInsert.length, error);

  if (error) {
    logger.error({ err: error }, "Error details:");
    throw error;
  }

  return data;
}

export { seedStatistics };
