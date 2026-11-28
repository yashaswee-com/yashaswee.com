import assert from "node:assert/strict";
import test from "node:test";

import { getOrCreate } from "@/scripts/idempotent-entity";

test("idempotent lookup recovers a concurrent creation", async () => {
  let attempts = 0;
  const result = await getOrCreate("entity", {
    find: async () => (++attempts > 1 ? "existing-id" : null),
    create: async () => {
      throw new Error("duplicate");
    },
  });

  assert.equal(result, "existing-id");
});
