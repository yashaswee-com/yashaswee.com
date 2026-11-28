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
