import * as fs from "node:fs/promises";
import * as path from "node:path";

import { precompile } from "@ark/aot/unplugin";
import ts from "dedent";
import { build } from "vite-plus/pack";

import baseTsdownConfig from "../../../tsdown.config.ts";

const outDir = path.resolve(import.meta.dirname, "./compiled");

await build({
  ...baseTsdownConfig,
  entry: [
    path.resolve(import.meta.dirname, "./index.ts"),
    path.resolve(import.meta.dirname, "./codec.ts"),
  ],
  outDir,
  dts: false,
  // Keep the benchmark's ArkErrors check on the validator's bundled runtime.
  plugins: [precompile.rolldown({ allowUnsafe: true })],
  deps: {
    alwaysBundle: [/^arktype(\/|$)/],
    neverBundle: [/^node:/],
  },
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
