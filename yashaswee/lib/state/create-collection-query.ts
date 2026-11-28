import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { StoreApi, UseBoundStore } from "zustand";

import { isSupabaseBrowserConfigured } from "@/lib/supabase";

import type { CollectionStoreState } from "./create-collection-store";

type QueryStore<Item> = UseBoundStore<StoreApi<CollectionStoreState<Item>>>;

interface CollectionQueryConfig<Item, Options extends object> {
  resource: string;
  fetcher: (options?: Options) => Promise<Item[]>;
  store: QueryStore<Item>;
}

type QueryOptions<Options extends object> = Options & { enabled?: boolean };

export function createCollectionQuery<
  Item,
  Options extends object = Record<string, never>,
>({ resource, fetcher, store }: CollectionQueryConfig<Item, Options>) {
  const queryKeys = {
    all: [resource] as const,
    lists: () => [resource, "list"] as const,
    list: (options?: Options) =>
      [...queryKeys.lists(), options ?? null] as const,
  };

  function useCollectionQuery(options: QueryOptions<Options> = {} as never) {
    const { enabled = true, ...filters } = options;
    const setItems = store((state) => state.setItems);
    const setIsLoading = store((state) => state.setIsLoading);
    const setError = store((state) => state.setError);
    const setLastFetched = store((state) => state.setLastFetched);
    const clearError = store((state) => state.clearError);

    return useQuery({
      queryKey: queryKeys.list(filters as Options),
      queryFn: async () => {
        setIsLoading(true);
        clearError();

        try {
          const items = await fetcher(filters as Options);
          setItems(items);
          setLastFetched(Date.now());
          return items;
        } catch (error) {
          const normalizedError =
            error instanceof Error ? error : new Error(String(error));
          setError(normalizedError);
          throw normalizedError;
        } finally {
          setIsLoading(false);
        }
      },
      enabled: enabled && isSupabaseBrowserConfigured(),
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
    });
  }

  function useRefetchCollection() {
    const queryClient = useQueryClient();
    const setItems = store((state) => state.setItems);
    const setIsLoading = store((state) => state.setIsLoading);
    const setError = store((state) => state.setError);
    const setLastFetched = store((state) => state.setLastFetched);
    const clearError = store((state) => state.clearError);

    return useMutation({
      mutationFn: async (options?: Options) => {
        setIsLoading(true);
        clearError();

        try {
          const items = await fetcher(options);
          setItems(items);
          setLastFetched(Date.now());
          queryClient.setQueryData(queryKeys.list(options), items);
          return items;
        } catch (error) {
          const normalizedError =
            error instanceof Error ? error : new Error(String(error));
          setError(normalizedError);
          throw normalizedError;
        } finally {
          setIsLoading(false);
        }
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
