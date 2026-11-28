/**
 * CTA Data Fetching
 * Fetches CTA from Supabase database
 */

import { createBrowserClient, createServerClient } from "@/lib/supabase";
import { DataAccessError } from "@/lib/data-access/supabase-repository";
import type { CtaProps } from "@/types";
import type { Database } from "@/types/supabase";

type CtaRow = Database["public"]["Tables"]["cta"]["Row"];

/**
 * Transform database row to CtaProps type
 */
function transformCta(row: CtaRow): CtaProps {
  return {
    title: row.title ?? undefined,
    description: row.description ?? undefined,
    buttonText: row.button_text ?? undefined,
    buttonUrl: row.button_url ?? undefined,
    items: row.items ?? undefined,
  };
}

/**
 * Fetch CTA from Supabase (client-side)
 * Note: CTA table should only have one row
 * @returns CTA props or null
 */
export async function fetchCta(): Promise<CtaProps | null> {
  return loadCta(createBrowserClient());
}

/**
 * Fetch CTA from Supabase (server-side)
 * Uses service role key for admin access
 * Note: CTA table should only have one row
 * @returns CTA props or null
 */
export async function fetchCtaServer(): Promise<CtaProps | null> {
  return loadCta(createServerClient());
}

async function loadCta(client: ReturnType<typeof createBrowserClient>) {
  const { data, error } = await client
    .from("cta")
    .select("*")
    .limit(1)
    .single();

  if (error) {
    throw new DataAccessError("call to action", error);
  }

  return data ? transformCta(data) : null;
}
