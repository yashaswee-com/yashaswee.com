import { DataState } from "@/lib/enums";

export function resolveDataState({
  itemCount,
  isLoading,
  error,
}: {
  itemCount: number;
  isLoading: boolean;
  error?: unknown;
}): DataState {
  if (itemCount > 0) {
    return DataState.Available;
  }
  if (isLoading) {
    return DataState.Loading;
  }
  if (error) {
    return DataState.Error;
  }
  return DataState.Empty;
}

interface ResolveCollectionDataOptions<Item> {
  provided?: Item[];
  queryData?: Item[];
  fallback: Item[];
  isLoading: boolean;
  error?: unknown;
  hasRemoteSource?: boolean;
}

export interface ResolvedCollectionData<Item> {
  items: Item[];
  state: DataState;
  isFallback: boolean;
}

export function resolveCollectionData<Item>({
  provided,
  queryData,
  fallback,
  isLoading,
  error,
  hasRemoteSource = true,
}: ResolveCollectionDataOptions<Item>): ResolvedCollectionData<Item> {
  if (provided !== undefined) {
    return {
      items: provided,
      state: provided.length ? DataState.Available : DataState.Empty,
      isFallback: false,
    };
  }

  if (queryData !== undefined) {
    return {
      items: queryData,
      state: queryData.length ? DataState.Available : DataState.Empty,
      isFallback: false,
    };
  }

  if (error) {
    return {
      items: fallback,
      state: fallback.length ? DataState.Stale : DataState.Error,
      isFallback: true,
    };
  }

  if (!hasRemoteSource) {
    return {
      items: fallback,
      state: fallback.length ? DataState.Available : DataState.Empty,
      isFallback: true,
    };
  }

  if (isLoading) {
    return { items: [], state: DataState.Loading, isFallback: false };
  }

  return {
    items: fallback,
    state: fallback.length ? DataState.Available : DataState.Empty,
    isFallback: true,
  };
}
