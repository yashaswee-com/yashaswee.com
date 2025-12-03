/**
 * Supabase Database Types
 * Type definitions for Supabase database tables
 *
 * Note: For production, consider using Supabase CLI to generate types:
 * npx supabase gen types typescript --project-id <project-id> > types/supabase.ts
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      gallery: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          type: "image" | "video" | null;
          asset_url: string | null;
          thumbnail_url: string | null;
          image: string | null;
          href: string | null;
          category_id: string | null;
          category: string;
          public: boolean;
          featured: boolean;
          priority: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          type?: "image" | "video" | null;
          asset_url?: string | null;
          thumbnail_url?: string | null;
          image?: string | null;
          href?: string | null;
          category_id?: string | null;
          category: string;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          type?: "image" | "video" | null;
          asset_url?: string | null;
          thumbnail_url?: string | null;
          image?: string | null;
          href?: string | null;
          category_id?: string | null;
          category?: string;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      // Add other tables as needed
      [key: string]: {
        Row: Record<string, unknown>;
        Insert: Record<string, unknown>;
        Update: Record<string, unknown>;
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      media_type: "image" | "video";
      social_platform:
        | "linkedin"
        | "github"
        | "email"
        | "phone"
        | "website"
        | "medium";
      theme_type: "light" | "dark" | "system";
    };
  };
}
