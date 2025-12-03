/**
 * Supabase Configuration
 * Set these environment variables or update directly
 * Uses dotenv to load .env files for scripts
 */

// Load environment variables from .env files (for scripts)
import { resolve } from "path";

import dotenv from "dotenv";

// Load .env.local first (highest priority), then .env
dotenv.config({ path: resolve(process.cwd(), ".env.local") });
dotenv.config({ path: resolve(process.cwd(), ".env") });

export const supabaseConfig = {
  url:
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    "https://ypslfdobiserjhaszwyd.supabase.co",
  serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  anonKey:
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    "",
  projectUrl:
    process.env.SUPABASE_PROJECT_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    "",
  apiKey:
    process.env.SUPABASE_API_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "",
};

// Validate configuration
if (!supabaseConfig.url || !supabaseConfig.serviceRoleKey) {
  console.error("[ERROR] Missing Supabase configuration!");
  console.error("Please set the following environment variables:");
  console.error("  - SUPABASE_URL");
  console.error("  - SUPABASE_SERVICE_ROLE_KEY");
  console.error("  - SUPABASE_ANON_KEY (optional)");
  process.exit(1);
}
