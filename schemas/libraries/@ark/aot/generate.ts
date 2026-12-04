import * as fs from "node:fs/promises";
import * as path from "node:path";

import { precompile } from "@ark/aot/unplugin";
import ts from "dedent";
import { build } from "vite-plus/pack";

import baseTsdownConfig from "../../../tsdown.config.ts";

const outDir = path.resolve(import.meta.dirname, "./compiled");

await build({
  ...baseTsdownConfig,
  entry: [path.resolve(import.meta.dirname, "./index.ts")],
  outDir,
  dts: false,
  // Keep ArkErrors shared with the benchmark's `type.errors` check.
  plugins: [precompile.rolldown({ allowUnsafe: true })],
  deps: {
    neverBundle: [/^arktype(\/|$)/, /node:/],
  },
});

// tsdown's bundled ArkType declarations are large and slowed type-checking; keep this inferred type small.
await fs.writeFile(
  path.join(outDir, "index.d.mts"),
  ts`
    import type {
      bigintStringCodec as sourceBigintStringCodec,
      bigintStringCodecEncoder as sourceBigintStringCodecEncoder,
      schema as sourceSchema,
    } from "../index.ts";

    export declare const schema: typeof sourceSchema;
    export declare const bigintStringCodec: typeof sourceBigintStringCodec;
    export declare const bigintStringCodecEncoder: typeof sourceBigintStringCodecEncoder;
  `,
);
