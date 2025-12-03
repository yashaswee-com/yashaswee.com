/**
 * Position of Responsibility Data Fetching
 * Fetches positions from Supabase database
 */

import { supabase, createServerClient } from "@/lib/supabase";
import type { PositionOfResponsibilityItem, Metric } from "@/types";
import type { Database } from "@/types/supabase";

type PositionRow =
  Database["public"]["Tables"]["positions_of_responsibility"]["Row"];

/**
 * Transform database row to PositionOfResponsibilityItem type
 */
async function transformPosition(
  row: PositionRow
): Promise<PositionOfResponsibilityItem> {
  // Fetch metrics for this position
  const { data: metricsData } = await supabase
    .from("position_metrics")
    .select("metric_id, metrics(*)")
    .eq("position_id", row.id);

  const metrics: Metric[] = [];
  if (metricsData) {
    for (const item of metricsData) {
      const metric = item.metrics as any;
      if (metric) {
        metrics.push({
          value: Number(metric.value) ?? 0,
          unit: metric.unit ?? "",
          label: metric.label ?? "",
          description: metric.description ?? "",
        });
      }
    }
  }

  return {
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    content: row.content ?? "",
    image: row.image ?? "",
    author: row.author ?? "",
    role: row.role ?? "",
    organization: row.organization ?? "",
    logo: row.logo ?? "",
    metrics,
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  };
}

/**
 * Fetch all positions from Supabase (client-side)
 * @param options - Optional filters
 * @returns Array of positions
 */
export async function fetchPositionsOfResponsibility(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<PositionOfResponsibilityItem[]> {
  try {
    let query = supabase
      .from("positions_of_responsibility")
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
      console.error("Error fetching positions:", error);
      return [];
    }

    if (!data) {
      return [];
    }

    // Transform each position (including fetching metrics)
    const positions = await Promise.all(
      data.map((row) => transformPosition(row))
    );

    return positions;
  } catch (error) {
    console.error("Error fetching positions:", error);
    return [];
  }
}

/**
 * Fetch all positions from Supabase (server-side)
 * Uses service role key for admin access
 * @param options - Optional filters
 * @returns Array of positions
 */
export async function fetchPositionsOfResponsibilityServer(options?: {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}): Promise<PositionOfResponsibilityItem[]> {
  try {
    const serverClient = createServerClient();

    let query = serverClient
      .from("positions_of_responsibility")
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
      console.error("Error fetching positions (server):", error);
      return [];
    }

    if (!data) {
      return [];
    }

    // Transform each position (including fetching metrics)
    const positions = await Promise.all(
      data.map(async (row) => {
        const { data: metricsData } = await serverClient
          .from("position_metrics")
          .select("metric_id, metrics(*)")
          .eq("position_id", row.id);

        const metrics: Metric[] = [];
        if (metricsData) {
          for (const item of metricsData) {
            const metric = item.metrics as any;
            if (metric) {
              metrics.push({
                value: Number(metric.value) ?? 0,
                unit: metric.unit ?? "",
                label: metric.label ?? "",
                description: metric.description ?? "",
              });
            }
          }
        }

        return {
          id: row.id,
          title: row.title,
          description: row.description ?? "",
          content: row.content ?? "",
          image: row.image ?? "",
          author: row.author ?? "",
          role: row.role ?? "",
          organization: row.organization ?? "",
          logo: row.logo ?? "",
          metrics,
          public: row.public ?? true,
          featured: row.featured ?? false,
          priority: row.priority ?? 0,
        };
      })
    );

    return positions;
  } catch (error) {
    console.error("Error fetching positions (server):", error);
    return [];
  }
}
