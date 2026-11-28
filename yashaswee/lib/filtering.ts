import { BaseItem } from "@/types";

/**
 * Three-level filtering utility for folio components
 * 1. Public visibility: Only show items where public === true
 * 2. Priority ordering: Sort by priority (lower number = higher priority)
 * 3. Featured filtering: Filter by featured flag if needed
 */

export interface FilterOptions {
  /** Only show public items (default: true) */
  publicOnly?: boolean;
  /** Only show featured items (default: false) */
  featuredOnly?: boolean;
  /** Sort by priority (default: true) */
  sortByPriority?: boolean;
  /** Maximum number of items to return (default: undefined = no limit) */
  limit?: number;
}

/**
 * Filters and sorts an array of items based on the three-level filtering system
 * @param items Array of items extending BaseItem
 * @param options Filtering options
 * @returns Filtered and sorted array
 */
export function filterItems<T extends BaseItem>(
  items: readonly T[],
  options: FilterOptions = {}
): T[] {
  const {
    publicOnly = true,
    featuredOnly = false,
    sortByPriority = true,
    limit,
  } = options;

  let filtered = [...items];

  // Level 1: Public visibility filter
  if (publicOnly) {
    filtered = filtered.filter((item) => item.public === true);
  }

  // Level 2: Featured filter (if requested)
  if (featuredOnly) {
    filtered = filtered.filter((item) => item.featured === true);
  }

  // Level 3: Priority sorting (lower number = higher priority)
  if (sortByPriority) {
    filtered = filtered.sort((a, b) => a.priority - b.priority);
  }

  // Apply limit if specified
  if (limit !== undefined) {
    filtered = filtered.slice(0, limit);
  }

  return filtered;
}

/**
 * Checks if there are any items after filtering
 * @param items Array of items extending BaseItem
 * @param options Filtering options
 * @returns true if there are items after filtering, false otherwise
 */
export function hasFilteredItems<T extends BaseItem>(
  items: readonly T[],
  options: FilterOptions = {}
): boolean {
  return filterItems(items, options).length > 0;
}

/**
 * Gets featured items only (public + featured + sorted by priority)
 * @param items Array of items extending BaseItem
 * @param limit Maximum number of featured items to return
 * @returns Array of featured items
 */
export function getFeaturedItems<T extends BaseItem>(
  items: readonly T[],
  limit?: number
): T[] {
  return filterItems(items, {
    publicOnly: true,
    featuredOnly: true,
    sortByPriority: true,
    limit,
  });
}

/**
 * Gets all public items (public + sorted by priority)
 * @param items Array of items extending BaseItem
 * @param limit Maximum number of items to return
 * @returns Array of public items
 */
export function getPublicItems<T extends BaseItem>(
  items: T[],
  limit?: number
): T[] {
  return filterItems(items, {
    publicOnly: true,
    featuredOnly: false,
    sortByPriority: true,
    limit,
  });
}
