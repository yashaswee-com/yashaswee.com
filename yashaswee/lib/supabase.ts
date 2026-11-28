/**
 * Supabase Client Configuration
 * Creates a Supabase client for use in the application
 */

import { createClient } from "@supabase/supabase-js";

import { getContentMode } from "@/lib/config/content-mode";
import type { Database } from "@/types/supabase";

// Get Supabase configuration from environment variables
type DatabaseClient = ReturnType<typeof createClient<Database>>;

let browserClient: DatabaseClient | undefined;

export function isSupabaseBrowserConfigured() {
  const { supabaseEnabled } = getContentMode();
  return Boolean(
    supabaseEnabled &&
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function isSupabaseServerConfigured() {
  return Boolean(
    isSupabaseBrowserConfigured() && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

function getPublicConfiguration() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing required Supabase configuration. Please set the following environment variables:\n" +
        "  - NEXT_PUBLIC_SUPABASE_URL\n" +
        "  - NEXT_PUBLIC_SUPABASE_ANON_KEY"
    );
  }

  return { url, anonKey };
}

export function createBrowserClient(): DatabaseClient {
  if (!browserClient) {
    const { url, anonKey } = getPublicConfiguration();
    browserClient = createClient<Database>(url, anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  return browserClient;
}

/**
 * Server-side Supabase client (for API routes and server components)
 * Uses service role key for admin access (bypasses RLS)
 */
export function createServerClient() {
  const { url } = getPublicConfiguration();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  if (!serviceRoleKey) {
    throw new Error(
      "Missing Supabase configuration for server client. Please set SUPABASE_SERVICE_ROLE_KEY"
    );
  }

  return createClient<Database>(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
