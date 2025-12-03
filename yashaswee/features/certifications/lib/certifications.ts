/**
 * Certifications Data Fetching
 * Fetches certifications from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { CertificationItem } from "@/types";
import type { Database } from "@/types/supabase";

type CertificationRow = Database["public"]["Tables"]["certifications"]["Row"];

/**
 * Transform database row to CertificationItem type
 */
function transformCertification(row: CertificationRow): CertificationItem {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    image: row.image ?? "",
    organization: row.organization ?? "",
    logo: row.logo ?? "",
    verificationUrl: row.verification_url ?? "",
    dateOfCompletion: row.date_of_completion ?? "",
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  };
}

/**
 * Fetch all certifications from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of certifications
 */
export async function fetchCertifications(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<CertificationItem[]> {
  try {
    let query = supabase
      .from("certifications")
      .select("*")
      .order("priority", { ascending: false });

    // Apply filters
    if (options?.public !== undefined) {
      query = query.eq("public", options.public);
    }

    if (options?.featured !== undefined) {
      query = query.eq("featured", options.featured);
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching certifications:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformCertification);
  } catch (error) {
    console.error("Error fetching certifications:", error);
    return [];
  }
}

/**
 * Fetch all certifications from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of certifications
 */
export async function fetchCertificationsServer(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<CertificationItem[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("certifications")
      .select("*")
      .order("priority", { ascending: false });

    // Apply filters
    if (options?.public !== undefined) {
      query = query.eq("public", options.public);
    }

    if (options?.featured !== undefined) {
      query = query.eq("featured", options.featured);
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching certifications (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformCertification);
  } catch (error) {
    console.error("Error fetching certifications (server):", error);
    return [];
  }
}
