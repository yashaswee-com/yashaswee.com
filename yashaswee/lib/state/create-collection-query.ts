import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  filterSnapshotCollection,
  usePortfolioSnapshot,
} from "@/components/providers/portfolio-content-provider";
import { getContentMode } from "@/lib/config/content-mode";
import { isSupabaseBrowserConfigured } from "@/lib/supabase";

import { withQueryLogging } from "./with-query-logging";

interface CollectionQueryConfig<Item, Options extends object> {
  resource: string;
  fetcher: (options?: Options) => Promise<Item[]>;
}

type QueryOptions<Options extends object> = Options & { enabled?: boolean };

export function createCollectionQuery<
  Item,
  Options extends object = Record<string, never>,
>({ resource, fetcher }: CollectionQueryConfig<Item, Options>) {
  const queryKeys = {
    all: [resource] as const,
    lists: () => [resource, "list"] as const,
    list: (options?: Options) =>
      [...queryKeys.lists(), options ?? null] as const,
  };

  function useCollectionQuery(options: QueryOptions<Options> = {} as never) {
    const { enabled = true, ...filters } = options;
    const snapshot = usePortfolioSnapshot();
    const { staticContent } = getContentMode();
    const snapshotItems = snapshot?.collections[resource] as Item[] | undefined;
    const initialData = snapshotItems
      ? filterSnapshotCollection(snapshotItems, filters)
      : undefined;

    return useQuery({
      queryKey: queryKeys.list(filters as Options),
      queryFn: () =>
        withQueryLogging(resource, () => fetcher(filters as Options)),
      enabled: enabled && !staticContent && isSupabaseBrowserConfigured(),
      initialData,
      staleTime: staticContent ? Number.POSITIVE_INFINITY : 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
    });
  }

  function useRefetchCollection() {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: async (options?: Options) => {
        const items = await withQueryLogging(resource, () => fetcher(options));
        queryClient.setQueryData(queryKeys.list(options), items);
        return items;
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({ queryKey: queryKeys.all });
      },
    });
  }

  return {
    queryKeys,
    useCollectionQuery,
    useRefetchCollection,
  };
}
