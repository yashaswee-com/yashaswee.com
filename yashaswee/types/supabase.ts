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
      achievements: {
        Row: {
          id: string;
          title: string;
          description: string;
          type: "image" | "video" | null;
          asset_url: string | null;
          thumbnail_url: string | null;
          url: string;
          image: string | null;
          number: string | null;
          date: string | null;
          status: string | null;
          category_id: string | null;
          category: string | null;
          rank: number | null;
          cash_prize: number;
          currency: string;
          icon: string | null;
          public: boolean;
          featured: boolean;
          priority: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          type?: "image" | "video" | null;
          asset_url?: string | null;
          thumbnail_url?: string | null;
          url: string;
          image?: string | null;
          number?: string | null;
          date?: string | null;
          status?: string | null;
          category_id?: string | null;
          category?: string | null;
          rank?: number | null;
          /** @default 0 - Database default: DEFAULT 0 */
          cash_prize?: number;
          /** @default 'INR' - Database default: DEFAULT 'INR' */
          currency?: string;
          icon?: string | null;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          type?: "image" | "video" | null;
          asset_url?: string | null;
          thumbnail_url?: string | null;
          url?: string;
          image?: string | null;
          number?: string | null;
          date?: string | null;
          status?: string | null;
          category_id?: string | null;
          category?: string | null;
          rank?: number | null;
          cash_prize?: number;
          currency?: string;
          icon?: string | null;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      badges: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          image: string;
          platform: string;
          issue_date: string;
          class_name: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          image: string;
          platform: string;
          issue_date: string;
          class_name?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          image?: string;
          platform?: string;
          issue_date?: string;
          class_name?: string | null;
          created_at?: string;
        };
      };
      certifications: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          image: string;
          organization_id: string | null;
          organization: string;
          logo: string | null;
          verification_url: string;
          date_of_completion: string;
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
          image: string;
          organization_id?: string | null;
          organization: string;
          logo?: string | null;
          verification_url: string;
          date_of_completion: string;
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
          image?: string;
          organization_id?: string | null;
          organization?: string;
          logo?: string | null;
          verification_url?: string;
          date_of_completion?: string;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      education: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          organization_id: string | null;
          organization: string;
          icon: string | null;
          duration: string;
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
          organization_id?: string | null;
          organization: string;
          icon?: string | null;
          duration: string;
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
          organization_id?: string | null;
          organization?: string;
          icon?: string | null;
          duration?: string;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      faqs: {
        Row: {
          id: string;
          question: string;
          answer: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          question: string;
          answer: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          question?: string;
          answer?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      cta: {
        Row: {
          id: string;
          title: string | null;
          description: string | null;
          button_text: string | null;
          button_url: string | null;
          items: string[] | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title?: string | null;
          description?: string | null;
          button_text?: string | null;
          button_url?: string | null;
          items?: string[] | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string | null;
          description?: string | null;
          button_text?: string | null;
          button_url?: string | null;
          items?: string[] | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      highlights: {
        Row: {
          id: string;
          title: string;
          description: string;
          image: string;
          url: string;
          public: boolean;
          featured: boolean;
          priority: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          image: string;
          url: string;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          image?: string;
          url?: string;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      logos: {
        Row: {
          id: string;
          description: string | null;
          image: string;
          class_name: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          description?: string | null;
          image: string;
          class_name?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          description?: string | null;
          image?: string;
          class_name?: string | null;
          created_at?: string;
        };
      };
      media_press: {
        Row: {
          id: string;
          title: string;
          summary: string;
          publisher: string;
          publisher_logo: string | null;
          date: string;
          author: string;
          author_avatar: string | null;
          author_role: string | null;
          url: string;
          image: string;
          tags: string[] | null;
          public: boolean;
          featured: boolean;
          priority: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          summary: string;
          publisher: string;
          publisher_logo?: string | null;
          date: string;
          author: string;
          author_avatar?: string | null;
          author_role?: string | null;
          url: string;
          image: string;
          tags?: string[] | null;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          summary?: string;
          publisher?: string;
          publisher_logo?: string | null;
          date?: string;
          author?: string;
          author_avatar?: string | null;
          author_role?: string | null;
          url?: string;
          image?: string;
          tags?: string[] | null;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      positions_of_responsibility: {
        Row: {
          id: string;
          title: string;
          description: string;
          content: string;
          image: string;
          author: string;
          role: string;
          organization_id: string | null;
          organization: string;
          logo: string | null;
          public: boolean;
          featured: boolean;
          priority: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          content: string;
          image: string;
          author: string;
          role: string;
          organization_id?: string | null;
          organization: string;
          logo?: string | null;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          content?: string;
          image?: string;
          author?: string;
          role?: string;
          organization_id?: string | null;
          organization?: string;
          logo?: string | null;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      statistics: {
        Row: {
          id: string;
          value: number;
          prefix: string | null;
          unit: string;
          label: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          value: number;
          prefix?: string | null;
          unit: string;
          label: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          value?: number;
          prefix?: string | null;
          unit?: string;
          label?: string;
          created_at?: string;
        };
      };
      technologies: {
        Row: {
          id: string;
          icon: string;
          label: string;
          description: string;
          href: string;
          public: boolean;
          featured: boolean;
          priority: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          icon: string;
          label: string;
          description: string;
          href: string;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          icon?: string;
          label?: string;
          description?: string;
          href?: string;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      testimonials: {
        Row: {
          id: string;
          name: string;
          role: string;
          content: string;
          rating: number | null;
          image: string;
          type: string | null;
          profile: string | null;
          public: boolean;
          featured: boolean;
          priority: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          role: string;
          content: string;
          rating?: number | null;
          image: string;
          type?: string | null;
          profile?: string | null;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          role?: string;
          content?: string;
          rating?: number | null;
          image?: string;
          type?: string | null;
          profile?: string | null;
          public?: boolean;
          featured?: boolean;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      timeline: {
        Row: {
          id: string;
          version: string;
          date: string;
          title: string;
          description: string;
          items: string[] | null;
          image: string | null;
          button_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          version: string;
          date: string;
          title: string;
          description: string;
          items?: string[] | null;
          image?: string | null;
          button_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          version?: string;
          date?: string;
          title?: string;
          description?: string;
          items?: string[] | null;
          image?: string | null;
          button_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      timeline_buttons: {
        Row: {
          id: string;
          url: string;
          text: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          url: string;
          text: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          url?: string;
          text?: string;
          created_at?: string;
        };
      };
      related_people: {
        Row: {
          id: string;
          name: string;
          avatar: string | null;
          affiliation: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          avatar?: string | null;
          affiliation?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          avatar?: string | null;
          affiliation?: string | null;
          created_at?: string;
        };
      };
      metrics: {
        Row: {
          id: string;
          value: number;
          unit: string;
          label: string;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          value: number;
          unit: string;
          label: string;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          value?: number;
          unit?: string;
          label?: string;
          description?: string | null;
          created_at?: string;
        };
      };
      footer_sections: {
        Row: {
          id: string;
          title: string;
          display_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          display_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          display_order?: number;
          created_at?: string;
        };
      };
      footer_links: {
        Row: {
          id: string;
          footer_section_id: string;
          name: string;
          href: string;
          display_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          footer_section_id: string;
          name: string;
          href: string;
          display_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          footer_section_id?: string;
          name?: string;
          href?: string;
          display_order?: number;
          created_at?: string;
        };
      };
      person: {
        Row: {
          id: string;
          first_name: string;
          last_name: string;
          full_name: string;
          email: string;
          phone: string | null;
          address: string | null;
          city: string | null;
          state: string | null;
          zip: string | null;
          country: string | null;
          bio: string | null;
          image: string | null;
          designation: string | null;
          department: string | null;
          university: string | null;
          location: string | null;
          featured_image: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          first_name: string;
          last_name: string;
          full_name: string;
          email: string;
          phone?: string | null;
          address?: string | null;
          city?: string | null;
          state?: string | null;
          zip?: string | null;
          country?: string | null;
          bio?: string | null;
          image?: string | null;
          designation?: string | null;
          department?: string | null;
          university?: string | null;
          location?: string | null;
          featured_image?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          first_name?: string;
          last_name?: string;
          full_name?: string;
          email?: string;
          phone?: string | null;
          address?: string | null;
          city?: string | null;
          state?: string | null;
          zip?: string | null;
          country?: string | null;
          bio?: string | null;
          image?: string | null;
          designation?: string | null;
          department?: string | null;
          university?: string | null;
          location?: string | null;
          featured_image?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      social_links: {
        Row: {
          id: string;
          person_id: string;
          platform:
            | "linkedin"
            | "github"
            | "email"
            | "phone"
            | "website"
            | "medium";
          href: string;
          label: string;
          description: string | null;
          display_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          person_id: string;
          platform:
            | "linkedin"
            | "github"
            | "email"
            | "phone"
            | "website"
            | "medium";
          href: string;
          label: string;
          description?: string | null;
          display_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          person_id?: string;
          platform?:
            | "linkedin"
            | "github"
            | "email"
            | "phone"
            | "website"
            | "medium";
          href?: string;
          label?: string;
          description?: string | null;
          display_order?: number;
          created_at?: string;
        };
      };
      site_config: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          url: string | null;
          image: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          url?: string | null;
          image?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          url?: string | null;
          image?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      site_sections: {
        Row: {
          id: string;
          site_config_id: string;
          section_key: string;
          title: string | null;
          description: string | null;
          config: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          site_config_id: string;
          section_key: string;
          title?: string | null;
          description?: string | null;
          config?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          site_config_id?: string;
          section_key?: string;
          title?: string | null;
          description?: string | null;
          config?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      audio_config: {
        Row: {
          id: string;
          name: string;
          data: string;
          duration: number | null;
          volume: number | null;
          loop: boolean;
          preload: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          data: string;
          duration?: number | null;
          volume?: number | null;
          loop?: boolean;
          preload?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          data?: string;
          duration?: number | null;
          volume?: number | null;
          loop?: boolean;
          preload?: boolean;
          created_at?: string;
        };
      };
      hero: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          type: "image" | "video";
          asset_url: string;
          thumbnail_url: string;
          href: string | null;
          category_id: string | null;
          category: string;
          public: boolean;
          featured: boolean;
          priority: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["hero"]["Row"],
          "id" | "created_at" | "updated_at"
        > & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["hero"]["Row"]>;
      };
      project_collaborators: {
        Row: {
          id: string;
          name: string;
          avatar: string | null;
          role: string;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["project_collaborators"]["Row"],
          "id" | "created_at"
        > & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["project_collaborators"]["Row"]
        >;
      };
      project_technologies: {
        Row: {
          id: string;
          name: string;
          icon: string;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["project_technologies"]["Row"],
          "id" | "created_at"
        > & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["project_technologies"]["Row"]
        >;
      };
      project_components: {
        Row: {
          id: string;
          name: string;
          image: string;
          title: string;
          description: string;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["project_components"]["Row"],
          "id" | "created_at"
        > & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["project_components"]["Row"]
        >;
      };
      project_accordions: {
        Row: {
          id: string;
          title: string;
          content: string;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["project_accordions"]["Row"],
          "id" | "created_at"
        > & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["project_accordions"]["Row"]
        >;
      };
      projects: {
        Row: {
          id: string;
          title: string;
          description: string;
          tagline: string | null;
          image: string;
          icon: string | null;
          type: "image" | "video" | null;
          asset_url: string | null;
          thumbnail_url: string | null;
          video: string | null;
          url: string | null;
          link: string | null;
          year: string;
          status: string | null;
          progress: number | null;
          public: boolean;
          featured: boolean;
          priority: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["projects"]["Row"],
          "id" | "created_at" | "updated_at"
        > & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["projects"]["Row"]>;
      };
      project_project_collaborators: {
        Row: {
          project_id: string;
          collaborator_id: string;
        };
        Insert: Database["public"]["Tables"]["project_project_collaborators"]["Row"];
        Update: Partial<
          Database["public"]["Tables"]["project_project_collaborators"]["Row"]
        >;
      };
      project_project_technologies: {
        Row: {
          project_id: string;
          technology_id: string;
        };
        Insert: Database["public"]["Tables"]["project_project_technologies"]["Row"];
        Update: Partial<
          Database["public"]["Tables"]["project_project_technologies"]["Row"]
        >;
      };
      project_project_components: {
        Row: {
          project_id: string;
          component_id: string;
        };
        Insert: Database["public"]["Tables"]["project_project_components"]["Row"];
        Update: Partial<
          Database["public"]["Tables"]["project_project_components"]["Row"]
        >;
      };
      project_project_accordions: {
        Row: {
          project_id: string;
          accordion_id: string;
          display_order: number;
        };
        Insert: Database["public"]["Tables"]["project_project_accordions"]["Row"];
        Update: Partial<
          Database["public"]["Tables"]["project_project_accordions"]["Row"]
        >;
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
