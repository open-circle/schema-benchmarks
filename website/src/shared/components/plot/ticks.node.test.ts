import { describe, expect, it } from "vite-plus/test";

import { getLogTicks } from "./ticks";

describe("getLogTicks", () => {
  it("covers the values with powers of ten", () => {
    expect(getLogTicks([0.000044, 0.02, 2.6])).toEqual([0.00001, 0.0001, 0.001, 0.01, 0.1, 1, 10]);
  });

  it("doesn't go past values which are already powers of ten", () => {
    expect(getLogTicks([0.001, 1])).toEqual([0.001, 0.01, 0.1, 1]);
  });

  it("has no ticks without any values", () => {
    expect(getLogTicks([])).toEqual([]);
  });
});
