import { createClient } from "@supabase/supabase-js";

import { createLogger } from "@/lib/logger";

import { supabaseConfig } from "./config";
import { getOrCreate } from "./idempotent-entity";

const logger = createLogger({ module: "scripts/utils" });

export const supabase = createClient(
  supabaseConfig.url,
  supabaseConfig.serviceRoleKey,
  {
    auth: { autoRefreshToken: false, persistSession: false },
  }
);

async function existingId(
  table: "categories" | "organizations",
  name: string
): Promise<string | null> {
  const { data, error } = await supabase
    .from(table)
    .select("id")
    .eq("name", name)
    .maybeSingle();
  if (error) throw error;
  return data?.id ?? null;
}

async function insertedId(
  table: "categories" | "organizations",
  values: { name: string; logo?: string }
): Promise<string> {
  const { data, error } = await supabase
    .from(table)
    .insert(values)
    .select("id")
    .single();
  if (error) throw error;
  if (!data?.id)
    throw new Error(`No id returned while creating ${values.name}`);
  return data.id;
}

export function getOrCreateCategory(name: string): Promise<string> {
  return getOrCreate(`category "${name}"`, {
    find: () => existingId("categories", name),
    create: () => insertedId("categories", { name }),
  });
}

export function getOrCreateOrganization(
  name: string,
  logo?: string
): Promise<string> {
  return getOrCreate(`organization "${name}"`, {
    find: () => existingId("organizations", name),
    create: () => insertedId("organizations", { name, logo }),
  });
}

export function logResult(
  table: string,
  success: boolean,
  count: number,
  error?: unknown
) {
  if (success) {
    logger.info({ table, count }, "Seed completed");
  } else {
    logger.error({ err: error, table }, "Seed failed");
  }
}
