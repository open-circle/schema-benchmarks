import type { OxlintOverride } from "vite-plus/lint";

export const schemasLint = {
  env: { node: true },
} satisfies Omit<OxlintOverride, "files">;

// allErrors benchmarks read lazy error getters (e.g. `void result.error`) for
// their materialization side effect; `void` marks the intentional discard
export const schemasBenchmarksLint = {
  rules: {
    "typescript/no-meaningless-void-operator": "off",
  },
} satisfies Omit<OxlintOverride, "files">;
