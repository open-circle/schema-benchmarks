import { describe, expect, it } from "vite-plus/test";

import { getTiming } from "./timing.ts";

describe("getTiming", () => {
  it("rounds to significant digits, whatever the magnitude", () => {
    expect(
      getTiming({
        mean: 0.00007114472608438796,
        p50: 4.007859655999997,
        rme: 0.6508371568712964,
        samplesCount: 3_050_257,
      }),
    ).toEqual({ mean: 0.00007114, p50: 4.008, rme: 0.651, samplesCount: 3_050_257 });
  });
});
