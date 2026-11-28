import assert from "node:assert/strict";
import test from "node:test";

import { getContentMode } from "../lib/config/content-mode";

function withFlags(
  staticContent: string | undefined,
  supabaseEnabled: string | undefined,
  callback: () => void
) {
  const originalStatic = process.env.NEXT_PUBLIC_STATIC_CONTENT;
  const originalSupabase = process.env.NEXT_PUBLIC_SUPABASE_ENABLED;

  if (staticContent === undefined) {
    delete process.env.NEXT_PUBLIC_STATIC_CONTENT;
  } else {
    process.env.NEXT_PUBLIC_STATIC_CONTENT = staticContent;
  }
  if (supabaseEnabled === undefined) {
    delete process.env.NEXT_PUBLIC_SUPABASE_ENABLED;
  } else {
    process.env.NEXT_PUBLIC_SUPABASE_ENABLED = supabaseEnabled;
  }

  try {
    callback();
  } finally {
    if (originalStatic === undefined) {
      delete process.env.NEXT_PUBLIC_STATIC_CONTENT;
    } else {
      process.env.NEXT_PUBLIC_STATIC_CONTENT = originalStatic;
    }
    if (originalSupabase === undefined) {
      delete process.env.NEXT_PUBLIC_SUPABASE_ENABLED;
    } else {
      process.env.NEXT_PUBLIC_SUPABASE_ENABLED = originalSupabase;
    }
  }
}

test("content mode supports all four explicit flag combinations", () => {
  for (const staticContent of [false, true]) {
    for (const supabaseEnabled of [false, true]) {
      withFlags(String(staticContent), String(supabaseEnabled), () => {
        assert.deepEqual(getContentMode(), {
          staticContent,
          supabaseEnabled,
        });
      });
    }
  }
});

test("content mode rejects missing or invalid flags", () => {
  withFlags(undefined, "false", () => {
    assert.throws(
      () => getContentMode(),
      /NEXT_PUBLIC_STATIC_CONTENT.*"true" or "false"/
    );
  });
  withFlags("true", "yes", () => {
    assert.throws(
      () => getContentMode(),
      /NEXT_PUBLIC_SUPABASE_ENABLED.*"true" or "false"/
    );
  });
});
