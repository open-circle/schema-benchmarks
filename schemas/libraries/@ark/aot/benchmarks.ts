import { getVersion } from "@schema-benchmarks/utils/node" with { type: "macro" };
import ts from "dedent";

import { assertNotReached, defineBenchmarks } from "#src";

import {
  ArkErrors,
  bigintStringCodec,
  bigintStringCodecEncoder,
  schema,
} from "./compiled/index.mjs";

export default defineBenchmarks({
  library: {
    name: "@ark/aot",
    optimizeType: "precompiled",
    version: await getVersion("@ark/aot"),
  },
  validation: {
    run(data) {
      return schema.allows(data);
    },
    snippet: ts`schema.allows(data)`,
  },
  parsing: {
    allErrors: {
      run(data) {
        return schema(data);
      },
      validateResult: (result) => !(result instanceof ArkErrors),
      getData: (result) => (result instanceof ArkErrors ? undefined : result),
      snippet: ts`schema(data)`,
    },
  },
  standard: {
    allErrors: { schema },
  },
  stack: {
    throw: (data) => {
      schema.assert(data);
      assertNotReached();
    },
    snippet: ts`schema.assert(data)`,
  },
  codec: [
    {
      encode: {
        run: (data) => bigintStringCodecEncoder.assert(data),
        snippet: ts`
          // setup-start
          const bigintStringCodec = codec("string", "bigint", {
            decode: (value) => BigInt(value),
            encode: (value) => value.toString(),
          });
          const bigintStringCodecEncoder = bigintStringCodec.encode;
          // setup-end
          bigintStringCodecEncoder.assert(data)
        `,
      },
      decode: {
        run: (data) => bigintStringCodec.assert(data),
        snippet: ts`
          // setup-start
          const bigintStringCodec = codec("string", "bigint", {
            decode: (value) => BigInt(value),
            encode: (value) => value.toString(),
          });
          // setup-end
          bigintStringCodec.assert(data)
        `,
      },
      acceptsUnknown: true,
    },
  ],
});
