import { describe, expect, it } from "vite-plus/test";

import { referenceWorkloads } from "./reference.ts";

describe("referenceWorkloads", () => {
  // A workload that fails early would do far less work than intended.
  it("should accept the reference data", () => {
    expect(referenceWorkloads.checks()).toBe(true);
    expect(referenceWorkloads.interpret().issues).toEqual([]);
    expect(referenceWorkloads.compile()).toBe(true);
  });
});
