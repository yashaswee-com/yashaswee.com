/**
 * Supabase Configuration
 * Set these environment variables or update directly
 * Uses dotenv to load .env files for scripts
 */

// Load environment variables from .env files (for scripts)
import { resolve } from "path";

import dotenv from "dotenv";

// Load .env.local first (highest priority), then .env
dotenv.config({ path: resolve(process.cwd(), ".env") });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceRoleKey) {
  throw new Error(
    "Missing Supabase configuration: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required"
  );
}

export const supabaseConfig = {
  url,
  serviceRoleKey,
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
