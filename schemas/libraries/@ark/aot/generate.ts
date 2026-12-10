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

await promiseAllKeyed({
  base: build({
    ...sharedConfig,
    outDir,
    // Keep the benchmark's ArkErrors check on the validator's bundled runtime.
    plugins: [precompile.rolldown({ allowUnsafe: true })],
  }),
  smallest: build({
    ...sharedConfig,
    outDir: smallestOutDir,
    plugins: [precompile.rolldown({ allowUnsafe: true, preset: "smallest" })],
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
