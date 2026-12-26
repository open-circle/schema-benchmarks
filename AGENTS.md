# Agent Instructions

## Project Commands

Use Vite+ (`vp`) for project commands and package management. Use `vpr <script-or-task>` for package scripts and Vite Tasks. If you do not have the global CLI, invoke the project-local CLI with `pnpm exec vp`.

- `vp check` runs formatting, lint, and type checks; use `vp lint --format=github` for GitHub Actions annotations.
- `vpr typecheck` runs the workspace TypeScript checks.
- `vpr test` runs unit and integration tests.
- `vpr e2e` runs Playwright end-to-end tests.
- `vpr schemas:build` builds the schemas package.
- `vpr bench:all` runs all benchmark suites through Vite Task.
- `vpr website:dev` starts the website locally.

Use `vp run <task>` (or its `vpr <task>` shorthand) for tasks configured in `vite.config.ts` or package scripts. `vp dev`, `vp build`, `vp test`, and `vp pack` are built-in Vite+ commands; use `vp run <name>` when you intend to run a package script or Vite Task with that name. Without global Vite+, use `pnpm exec vp run <task>`.

Run the narrowest relevant command first, then broaden validation when the change warrants it.

## Repository Areas

- `schemas/` contains validation-library adapters and schema definitions.
- `bench/` contains benchmark runners and result generation.
- `website/` contains the frontend and end-to-end tests.
- `json-schema-tests/` contains the JSON Schema compliance suite.
- `utils/` contains shared utilities used across packages.

Keep changes in the package that owns the behavior. Follow neighboring implementations before introducing new abstractions.

## Common Changes

When adding a validation library:

1. Add the dependency to the `schemas` package.
2. Add a library folder under `schemas/libraries/`.
3. Add its schema definition and benchmark definitions.
4. Add download benchmarks matching typical library usage.
5. Add a `types/index.ts` (schema plus `Input`/`Output` aliases, or a `noInference` reason) and a `types/fromType.ts` (a `style` plus a schema built against the shared `Product` type) when applicable.
6. Run `vpr schemas:build` and the relevant benchmark commands (for example, `vpr bench:all`).

Use existing library folders as templates and preserve the library's idiomatic API in the adapter.

## Testing Conventions

- Use `*.node.test.ts` for Node.js behavior.
- Use `*.browser.test.ts(x)` for DOM-specific behavior.
- Use `*.test-d.ts` for complex TypeScript typing behavior.

Prefer focused tests for the changed package before running the repository-wide checks. Update tests when changing behavior or public contracts.

When available, prefer using VSCode's built-in test runner instead of CLI commands.

## Generated Files and External Data

Do not edit generated files manually when a repository command can regenerate them. Check the owning package scripts and nearby documentation for the generation command.

Benchmark output and external API data can be regenerated or refreshed by scripts. Avoid committing incidental output changes unless the change requires them or the existing workflow expects them.

## Style and Scope

- Follow the existing TypeScript, React, and package-local patterns.
- Use Vite+ for linting and formatting.
- Avoid unrelated refactors, dependency upgrades, and formatting churn.
- Preserve existing public APIs unless the task explicitly requires a breaking change.
- Do not add inline comments unless they clarify non-obvious behavior.

## Git and Contributions

Read `CONTRIBUTING.md` for setup, Git etiquette, library contribution details, and pull request expectations. In particular, prefer a linear history without merge commits.

Rebasing and force pushing are for humans only. Agents must never rewrite history, including through `gh stack rebase` or `gh stack sync`. If a branch needs it, stop and ask the user to do it.

Register stacked pull requests as a stack on GitHub, either by opening them with `gh stack submit --auto --open` or by linking existing ones with `gh stack link <pr> <pr>...`, bottom to top. `gh pr create --base <branch>` alone doesn't do this, and CI, the benchmarks and deploy previews only cover pull requests that target `main` or are in a stack.

The benchmarks push a results commit to the pull request's branch, so any branches stacked above it then need a rebase.

When a pull request changes how the website looks, include before and after screenshots in its description:

- Capture the real site. Each pull request has a deploy preview at `https://deploy-preview-<number>--schemabenchmarks.netlify.app`, so in a stack, "before" is the preview of the pull request below.
- Use the same benchmark results for both images, as `main` may have newer ones than the branch.
- Capture at the width people will see, not only in Storybook, and check each image before uploading it.
- Reference the images in the body as `![alt text](./before.png)`, then upload them with `gh pr edit <number> --body-file body.md --attach ./before.png --attach ./after.png`. `gh` replaces each reference with the uploaded URL. `gh pr create` accepts `--attach` too.
- `--body-file` replaces the whole description, so start from the current one when editing.

AI assistance is welcome for speeding up work, but every change must be reviewed and tested by a human before submission.

## Aggregate Errors

When presented with the potential for multiple errors (e.g. an `.errors` array from a parsing result), prefer throwing an AggregateError that encapsulates all individual errors, instead of only throwing the first one.

```ts
// bad
if (workspace.errors.length) throw workspace.errors[0];

// good
if (workspace.errors.length)
  throw new AggregateError(workspace.errors, "Failed to parse pnpm-workspace.yaml");
```

<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Imports

Import `defineConfig` from `vite-plus` in `vite.config.ts`. Import test APIs (`describe`, `it`/`test`, `expect`, `vi`, hooks) from `vite-plus/test`, not from `vitest` or `@jest/globals`. A single `vite-plus` install provides them; `vp test` resolves its bundled Vitest 5 even if `vitest` is not in `package.json`, so run `tsc` and `vp lint` to catch leftover `vitest` imports that npm hoisting masks.

- Keep test configuration in the `test` block of `vite.config.ts` and remove `vitest.config.*` — Vitest loads `vitest.config.*` before `vite.config.ts` and ignores `test` settings in `vite.config.ts` while it exists.
- Custom matchers (`expect.extend`): declare methods directly on `interface Matchers<R extends void | Promise<void> = void | Promise<void>, T = unknown>` inside `declare module 'vite-plus/test'` with `import 'vite-plus/test'`. Keeping `declare module 'vitest'` requires a direct `vitest` dependency pinned to Vite+'s exact bundled version. Return `R` for synchronous matchers and `Promise<void>` for asynchronous matchers. Avoid legacy `Assertion<T>` declarations that return the received type, `unknown` or `any`. Keep generic defaults identical or `tsc` reports `TS2428`.
- Register jest-dom matchers with `import '@testing-library/jest-dom/vitest'` in a file listed in `test.setupFiles` or in each test file that uses them. The root entry targets Jest. For type checking, include the TypeScript setup file in `tsconfig.json` or add `@testing-library/jest-dom/vitest` to `compilerOptions.types`. The `types` entry loads declarations only. With jest-dom `<8` or `TS2428`/`TS2320` in `node_modules` `.d.ts` files, set `skipLibCheck: true` and verify matcher types in `.ts` files with `@ts-expect-error` probes. For global test types without a direct `vitest` dependency, use `"vite-plus/test/globals"` in `tsconfig.json` `types` instead of `"vitest/globals"`.
- Migrating from Jest? Follow `node_modules/vite-plus/docs/guide/migrate-jest.md`: `vp migrate` does not convert Jest tests or config. Move `jest.config.*` into `test` in `vite.config.ts` (merge `setupFiles` + `setupFilesAfterEnv` into `test.setupFiles`), convert `jest.*` to `vi` from `vite-plus/test`, rewrite `moduleNameMapper` aliases/extension regexes (anchor with `^.*` and absolute paths), remove `'jest'` from `tsconfig` `types`, and uninstall `jest`, `ts-jest`/`babel-jest`, `@types/jest`, and `jest-environment-*`.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
