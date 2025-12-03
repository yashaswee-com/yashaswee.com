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
export async function getOrCreateCategory(name: string): Promise<string | null> {
  try {
    // First try to find existing category
    const { data: existing, error: fetchError } = await supabase
      .from("categories")
      .select("id")
      .eq("name", name)
      .maybeSingle();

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
      const { data: existingCategory } = await supabase
        .from("categories")
        .select("id")
        .eq("name", name)
        .single();
      
      if (existingCategory) {
        return existingCategory.id;
      }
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
      const { data: existingOrg } = await supabase
        .from("organizations")
        .select("id")
        .eq("name", name)
        .single();
      
      if (existingOrg) {
        return existingOrg.id;
      }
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
  error?: any
) {
  if (success) {
    console.log(`[OK] Seeded ${count} ${table}`);
  } else {
    console.error(`[ERROR] Error seeding ${table}:`, error);
  }
}

