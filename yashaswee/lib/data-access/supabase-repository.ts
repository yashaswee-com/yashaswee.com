import type { PostgrestError, SupabaseClient } from "@supabase/supabase-js";

import { createBrowserClient, createServerClient } from "@/lib/supabase";
import type { Database } from "@/types/supabase";

export type AppSupabaseClient = SupabaseClient<Database>;

export interface SupabaseResult<Row> {
  data: Row[] | null;
  error: PostgrestError | null;
}

interface CollectionRepositoryConfig<Row, Item, Options> {
  resource: string;
  query: (
    client: AppSupabaseClient,
    options?: Options
  ) => PromiseLike<SupabaseResult<Row>>;
  map: (row: Row) => Item | Promise<Item>;
}

export class DataAccessError extends Error {
  constructor(
    resource: string,
    public readonly cause: PostgrestError | unknown
  ) {
    super(`Failed to load ${resource}`);
    this.name = "DataAccessError";
  }
}

export function createSupabaseCollectionRepository<
  Row,
  Item,
  Options = Record<string, never>,
>({ resource, query, map }: CollectionRepositoryConfig<Row, Item, Options>) {
  async function fetch(
    client: AppSupabaseClient,
    options?: Options
  ): Promise<Item[]> {
    try {
      const { data, error } = await query(client, options);

      if (error) {
        throw new DataAccessError(resource, error);
      }

      return await Promise.all((data ?? []).map(map));
    } catch (error) {
      if (error instanceof DataAccessError) {
        throw error;
      }

      throw new DataAccessError(resource, error);
    }
  }

  return {
    browser: (options?: Options) => fetch(createBrowserClient(), options),
    server: (options?: Options) => fetch(createServerClient(), options),
  };
}
