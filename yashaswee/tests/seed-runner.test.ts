import assert from "node:assert/strict";
import test from "node:test";

import { runSeedCommands } from "@/scripts/seed-runner";

test("seed runner rolls back completed commands on failure", async () => {
  const events: string[] = [];
  await assert.rejects(() =>
    runSeedCommands([
      {
        name: "one",
        execute: async () => events.push("execute"),
        rollback: async () => {
          events.push("rollback");
        },
      },
      {
        name: "two",
        dependsOn: ["one"],
        execute: async () => {
          throw new Error("failed");
        },
      },
    ])
  );
  assert.deepEqual(events, ["execute", "rollback"]);
});
