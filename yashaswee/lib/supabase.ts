/**
 * Supabase Client Configuration
 * Creates a Supabase client for use in the application
 */

import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/types/supabase";

// Get Supabase configuration from environment variables
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://ypslfdobiserjhaszwyd.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlwc2xmZG9iaXNlcmpoYXN6d3lkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3Nzg1MzYsImV4cCI6MjA4MDM1NDUzNn0.NzfyibZA1t8_C0BSMvsJicGkTj4FsSv4C4RvRua5oSg";

// Validate configuration
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "[WARN] Supabase configuration missing! Please set the following environment variables:",
    "\n  - NEXT_PUBLIC_SUPABASE_URL",
    "\n  - NEXT_PUBLIC_SUPABASE_ANON_KEY"
  );
}

/**
 * Create and export Supabase client
 * Uses the anon key for client-side access (read-only, respects RLS policies)
 */
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

/**
 * Server-side Supabase client (for API routes and server components)
 * Uses service role key for admin access (bypasses RLS)
 */
export function createServerClient() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Missing Supabase configuration for server client. Please set SUPABASE_SERVICE_ROLE_KEY"
    );
  }

  return createClient<Database>(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
