import * as fs from "node:fs/promises";
import * as path from "node:path";

import { precompile } from "@ark/aot/unplugin";
import { promiseAllKeyed } from "@schema-benchmarks/utils";
import ts from "dedent";
import type { UserConfig } from "vite-plus/pack";
import { build } from "vite-plus/pack";

import baseTsdownConfig from "../../../tsdown.config.ts";

const outDir = path.resolve(import.meta.dirname, "./compiled");
const smallestOutDir = path.resolve(import.meta.dirname, "./compiled/smallest");
const introspectableOutDir = path.resolve(import.meta.dirname, "./compiled/introspectable");

const sharedConfig: UserConfig = {
  ...baseTsdownConfig,
  entry: [
    path.resolve(import.meta.dirname, "./index.ts"),
    path.resolve(import.meta.dirname, "./codec.ts"),
  ],
  dts: false,
  deps: {
    alwaysBundle: [/^arktype(\/|$)/],
    neverBundle: [/^node:/],
  },
};

const sharedBenchmarkMembers = {
  assert: true,
  meta: false,
  methods: false,
  withContext: false,
  "~standard": true,
} as const;

const benchmarkMembers = {
  ...sharedBenchmarkMembers,
  description: false,
  expression: false,
  json: false,
  toJSON: false,
  toJsonSchema: false,
  "~standard.jsonSchema": false,
} as const;

await promiseAllKeyed({
  base: build({
    ...sharedConfig,
    outDir,
    // Keep the benchmark's ArkErrors check on the validator's bundled runtime.
    plugins: [precompile.rolldown({ allowUnsafe: true, members: benchmarkMembers })],
  }),
  smallest: build({
    ...sharedConfig,
    outDir: smallestOutDir,
    plugins: [
      precompile.rolldown({
        allowUnsafe: true,
        members: benchmarkMembers,
        preset: "smallest",
      }),
    ],
  }),
  introspectable: build({
    ...sharedConfig,
    outDir: introspectableOutDir,
    plugins: [
      precompile.rolldown({
        allowUnsafe: true,
        members: sharedBenchmarkMembers,
        preset: "introspectable",
      }),
    ],
  }),
});

// tsdown's bundled ArkType declarations are large and slowed type-checking; keep this inferred type small.
await fs.writeFile(
  path.join(outDir, "index.d.mts"),
  ts`
    import type { schema as sourceSchema } from "../index.ts";
    import type { ArkErrors as sourceArkErrors } from "arktype/runtime";

    export declare const ArkErrors: typeof sourceArkErrors;
    export declare const schema: typeof sourceSchema;
  `,
);
await fs.writeFile(
  path.join(outDir, "codec.d.mts"),
  ts`
    import type {
      bigintStringCodec as sourceBigintStringCodec,
      bigintStringCodecEncoder as sourceBigintStringCodecEncoder,
    } from "../codec.ts";

    export declare const bigintStringCodec: typeof sourceBigintStringCodec;
    export declare const bigintStringCodecEncoder: typeof sourceBigintStringCodecEncoder;
  `,
);
await fs.writeFile(
  path.join(smallestOutDir, "index.d.mts"),
  ts`
    import type { schema as sourceSchema } from "../../index.ts";
    import type { ArkErrors as sourceArkErrors } from "arktype/runtime";

    export declare const ArkErrors: typeof sourceArkErrors;
    export declare const schema: typeof sourceSchema;
  `,
);

await fs.writeFile(
  path.join(smallestOutDir, "codec.d.mts"),
  ts`
    import type {
      bigintStringCodec as sourceBigintStringCodec,
      bigintStringCodecEncoder as sourceBigintStringCodecEncoder,
    } from "../../codec.ts";

    export declare const bigintStringCodec: typeof sourceBigintStringCodec;
    export declare const bigintStringCodecEncoder: typeof sourceBigintStringCodecEncoder;
  `,
);

await fs.writeFile(
  path.join(introspectableOutDir, "index.d.mts"),
  ts`
    import type { schema as sourceSchema } from "../../index.ts";
    import type { ArkErrors as sourceArkErrors } from "arktype/runtime";

    export declare const ArkErrors: typeof sourceArkErrors;
    export declare const schema: typeof sourceSchema;
  `,
);

await fs.writeFile(
  path.join(introspectableOutDir, "codec.d.mts"),
  ts`
    import type {
      bigintStringCodec as sourceBigintStringCodec,
      bigintStringCodecEncoder as sourceBigintStringCodecEncoder,
    } from "../../codec.ts";

    export declare const bigintStringCodec: typeof sourceBigintStringCodec;
    export declare const bigintStringCodecEncoder: typeof sourceBigintStringCodecEncoder;
  `,
);
