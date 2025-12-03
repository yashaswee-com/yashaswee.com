/**
 * Testimonial Data Fetching
 * Fetches testimonials from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { TestimonialItem } from "@/types";
import type { Database } from "@/types/supabase";

type TestimonialRow = Database["public"]["Tables"]["testimonials"]["Row"];

/**
 * Transform database row to TestimonialItem type
 */
function transformTestimonial(row: TestimonialRow): TestimonialItem {
  return {
    id: row.id,
    name: row.name ?? "",
    role: row.role ?? "",
    content: row.content ?? "",
    rating: row.rating ?? 5,
    image: row.image ?? "",
    type: row.type ?? "",
    profile: row.profile ?? "",
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  };
}

/**
 * Fetch all testimonials from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of testimonials
 */
export async function fetchTestimonials(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<TestimonialItem[]> {
  try {
    let query = supabase
      .from("testimonials")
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
      console.error("Error fetching testimonials:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformTestimonial);
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return [];
  }
}

/**
 * Fetch all testimonials from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of testimonials
 */
export async function fetchTestimonialsServer(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<TestimonialItem[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("testimonials")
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
      console.error("Error fetching testimonials (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    return data.map(transformTestimonial);
  } catch (error) {
    console.error("Error fetching testimonials (server):", error);
    return [];
  }
}
