import runtypes from "@mionjs/devtools/runtypes/vite";
import { filterTransform } from "@schema-benchmarks/utils/rolldown";
import ttsc from "@ttsc/unplugin/vite";
import macros from "unplugin-macros/vite";
import { defineConfig, lazyPlugins, type Plugin } from "vite-plus";

import tsdownConfig from "./tsdown.config.js";
import { mionPathPattern, mionTsconfig, typiaPathPattern } from "./tsdown.config.ts";

export default defineConfig({
  pack: tsdownConfig,
  plugins: lazyPlugins(() => [
    filterTransform(ttsc(), typiaPathPattern),
    // typed as `Plugin | Plugin[]`, but returns a single plugin
    filterTransform(runtypes({ tsconfig: mionTsconfig }) as Plugin, mionPathPattern),
    macros(),
  ]),
  test: {
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      reportsDirectory: "./coverage",
      include: ["src/**/*.ts", "libraries/**/*.ts", "dist/*.mjs"],
      exclude: ["**/*.test.ts", "**/*.test-d.ts", "**/download/**/*.ts"],
    },
    projects: [
      {
        test: {
          name: "node",
          include: ["**/*.node.test.ts"],
        },
      },
      {
        test: {
          name: "typecheck",
          typecheck: {
            enabled: true,
            only: true,
            include: ["**/*.test-d.ts"],
          },
        },
      },
    ],
  },
  run: {
    tasks: {
      // Replaces the implicit prebuild/postbuild scripts with one explicit, cached pipeline.
      build: {
        command: [
          "vpr gen:paseri",
          "vpr gen:zod-compiler",
          "vpr gen:ark-aot",
          "vp pack",
          "vpr gen:json-schemas",
        ],
        cache: {
          untrackedEnv: ["TTSC_CACHE_DIR"],
        },
      },
    },
  },
});
