import assert from "node:assert/strict";
import test from "node:test";

import { DataState } from "@/lib/enums";
import { resolveCollectionData } from "@/lib/state/resolve-data-state";

test("an explicit empty remote result is not replaced by fallback data", () => {
  const result = resolveCollectionData({
    queryData: [],
    fallback: ["fallback"],
    isLoading: false,
  });

  assert.deepEqual(result.items, []);
  assert.equal(result.state, DataState.Empty);
  assert.equal(result.isFallback, false);
});

test("fallback after an error is explicitly stale", () => {
  const result = resolveCollectionData({
    queryData: undefined,
    fallback: ["cached"],
    isLoading: false,
    error: new Error("network"),
  });

  assert.equal(result.state, DataState.Stale);
  assert.equal(result.isFallback, true);
});
