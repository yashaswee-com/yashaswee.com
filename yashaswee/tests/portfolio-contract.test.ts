import assert from "node:assert/strict";
import test from "node:test";

import { decodePortfolioNavigation } from "@/lib/portfolio/types";

test("portfolio decoder rejects an invalid nested response", () => {
  assert.throws(() =>
    decodePortfolioNavigation({
      person: { status: "available", items: [{ fullName: 3 }] },
      site: { status: "available", items: [] },
      projects: { status: "available", items: [] },
      highlights: { status: "available", items: [] },
      achievements: { status: "available", items: [] },
    })
  );
});
