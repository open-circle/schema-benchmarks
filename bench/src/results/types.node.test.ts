import * as v from "valibot";
import { describe, expect, it } from "vite-plus/test";

import { codecResultSchema, initializationResultSchema } from "./types.ts";

const timing = { mean: 2, p50: 1, rme: 0.5, samplesCount: 100 };

const initialization = {
  type: "initialization",
  id: "id",
  libraryName: "library",
  version: "1.0.0",
  snippet: "object({})",
  optimizeType: "none",
};

const codec = {
  type: "codec",
  id: "id",
  libraryName: "library",
  version: "1.0.0",
  optimizeType: "none",
};

describe("timing", () => {
  it("keeps every statistic", () => {
    const result = { ...initialization, ...timing };
    expect(v.parse(initializationResultSchema, result)).toEqual(result);
  });

  it("keeps every statistic for each codec direction", () => {
    const result = {
      ...codec,
      encode: { snippet: "encode(data)", ...timing },
      decode: { snippet: "decode(data)", ...timing },
    };
    expect(v.parse(codecResultSchema, result)).toEqual(result);
  });

  it("accepts older results that only have a mean", () => {
    expect(v.is(initializationResultSchema, { ...initialization, mean: 2 })).toBe(true);
    expect(
      v.is(codecResultSchema, {
        ...codec,
        encode: { snippet: "encode(data)", mean: 2 },
        decode: { snippet: "decode(data)", mean: 2 },
      }),
    ).toBe(true);
  });
});
