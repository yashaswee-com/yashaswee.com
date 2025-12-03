/**
 * FAQs Data Fetching
 * Fetches FAQs from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { FaqItem } from "@/types";
import type { Database } from "@/types/supabase";

type FaqRow = Database["public"]["Tables"]["faqs"]["Row"];

/**
 * Transform database row to FaqItem type
 */
function transformFaq(row: FaqRow): FaqItem {
  return {
    id: row.id,
    question: row.question ?? "",
    answer: row.answer ?? "",
  };
}

/**
 * Fetch all FAQs from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of FAQ items
 */
export async function fetchFaqs(options?: {
  limit?: number;
}): Promise<FaqItem[]> {
  try {
    let query = supabase
      .from("faqs")
      .select("*")
      .order("created_at", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching FAQs:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformFaq);
  } catch (error) {
    console.error("Error fetching FAQs:", error);
    return [];
  }
}

/**
 * Fetch all FAQs from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of FAQ items
 */
export async function fetchFaqsServer(options?: {
  limit?: number;
}): Promise<FaqItem[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("faqs")
      .select("*")
      .order("created_at", { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching FAQs (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformFaq);
  } catch (error) {
    console.error("Error fetching FAQs (server):", error);
    return [];
  }
}
