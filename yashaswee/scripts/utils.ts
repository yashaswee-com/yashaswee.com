/**
 * Utility functions for seeding
 */

import { createClient } from "@supabase/supabase-js";

import { supabaseConfig } from "./config";

// Create Supabase client with service role key for admin access
export const supabase = createClient(
  supabaseConfig.url,
  supabaseConfig.serviceRoleKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

/**
 * Get or create a category
 */
export async function getOrCreateCategory(
  name: string
): Promise<string | null> {
  try {
    // First try to find existing category
    const { data: existing, error: fetchError } = await supabase
      .from("categories")
      .select("id")
      .eq("name", name)
      .maybeSingle();

    if (fetchError) {
      console.error(`Error fetching category "${name}":`, fetchError.message);
      throw new Error(
        `Failed to fetch category "${name}": ${fetchError.message}`
      );
    }

    if (existing) {
      return existing.id;
    }

    // If not found, try to create new category
    const { data: newCategory, error: insertError } = await supabase
      .from("categories")
      .insert({ name })
      .select("id")
      .single();

    // If duplicate key error, fetch the existing one
    if (insertError && insertError.code === "23505") {
      const { data: existingCategory, error: fetchError } = await supabase
        .from("categories")
        .select("id")
        .eq("name", name)
        .maybeSingle();

      // Check for fetch errors and propagate them
      if (fetchError) {
        console.error(
          `Error fetching existing category ${name} after duplicate key error:`,
          fetchError
        );
        throw new Error(
          `Failed to fetch existing category after duplicate key error: ${fetchError.message}`
        );
      }

      // Handle concurrent delete scenario
      if (!existingCategory) {
        const error = new Error(
          `Category ${name} was deleted concurrently after duplicate key error. This indicates a race condition.`
        );
        console.error(error.message);
        throw error;
      }

      return existingCategory.id;
    }

    if (insertError && insertError.code !== "23505") {
      console.error(`Error creating category ${name}:`, insertError);
      return null;
    }

    return newCategory?.id || null;
  } catch (error) {
    console.error(`Error in getOrCreateCategory for ${name}:`, error);
    return null;
  }
}

/**
 * Get or create an organization
 */
export async function getOrCreateOrganization(
  name: string,
  logo?: string
): Promise<string | null> {
  try {
    // First try to find existing organization
    const { data: existing, error: fetchError } = await supabase
      .from("organizations")
      .select("id")
      .eq("name", name)
      .maybeSingle();

    if (fetchError) {
      console.error(
        `Error fetching organization "${name}":`,
        fetchError.message
      );
      throw new Error(
        `Failed to fetch organization "${name}": ${fetchError.message}`
      );
    }

    if (existing) {
      return existing.id;
    }

    // If not found, try to create new organization
    const { data: newOrg, error: insertError } = await supabase
      .from("organizations")
      .insert({ name, logo })
      .select("id")
      .single();

    // If duplicate key error, fetch the existing one
    if (insertError && insertError.code === "23505") {
      const { data: existingOrg, error: queryError } = await supabase
        .from("organizations")
        .select("id")
        .eq("name", name)
        .maybeSingle();

      // Check for query errors and handle them explicitly
      if (queryError) {
        console.error(
          `Error fetching existing organization ${name} after duplicate key error:`,
          queryError
        );
        throw new Error(
          `Failed to fetch existing organization after duplicate key error: ${queryError.message}`
        );
      }

      // If data is present, return its id
      if (existingOrg) {
        return existingOrg.id;
      }

      // Handle concurrent delete scenario (data is null/undefined)
      const error = new Error(
        `Organization ${name} was deleted concurrently after duplicate key error. This indicates a race condition.`
      );
      console.error(error.message);
      throw error;
    }

    if (insertError && insertError.code !== "23505") {
      console.error(`Error creating organization ${name}:`, insertError);
      return null;
    }

    return newOrg?.id || null;
  } catch (error) {
    console.error(`Error in getOrCreateOrganization for ${name}:`, error);
    return null;
  }
}

/**
 * Helper to log success/error
 */
export function logResult(
  table: string,
  success: boolean,
  count: number,
  error?: unknown
) {
  if (success) {
    console.log(`[OK] Seeded ${count} ${table}`);
  } else {
    console.error(`[ERROR] Error seeding ${table}:`, error);
  }
}
