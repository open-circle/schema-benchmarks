---
name: monorepo-like-corbin
description: "Organize monorepo workspaces and reusable packages using Corbin Crutchley's preferences. Use when configuring multi-app development, package dependency resolution, shared configuration, library examples, package boundaries, or extensible library APIs. Do not reorganize a monorepo merely because an unrelated change happens inside one."
---

# Monorepo Like Corbin

Keep related apps, libraries, and examples easy to develop together while giving each project clear dependencies and responsibilities. Apply these preferences to the requested work and preserve explicit repository constraints.

## Delegate process orchestration

Use established task orchestration such as Nx or Turborepo when apps or sidecar processes need to run together. Prefer Nx when choosing new orchestration tooling; Turborepo is also acceptable.

Never create custom scripts for spawning apps or managing their companion processes. Root package scripts can delegate to the orchestrator, and each project can expose its own development command. Keep process coordination in the tooling built for it.

## Give each project scoped dependencies

Prefer workspace tooling that supports scoped dependency resolution for each package, app, and example whenever possible. Use pnpm workspaces for new JavaScript or TypeScript workspace choices.

Declare dependencies in the project that uses them rather than relying on dependencies that happen to be available from the root or another project. Treat examples as workspace consumers with their own dependency declarations.

## Share configuration with local overrides

Keep common ESLint, TypeScript, and similar tooling configuration in shared files or configuration packages. Have projects extend or compose those defaults, with local overrides for their particular needs. Avoid independent copies of the same baseline that drift as projects evolve.

## Make examples part of the library

For a library-focused monorepo, always include an `examples/` folder. Use it as implicit documentation: show how someone uses the library in a realistic application or integration.

Have examples consume the library's public API and keep them current as that API changes. Demonstrate real usage rather than filling the folder with placeholders or snippets that depend on private implementation details.

## Choose package boundaries for a reason

Break code into a separate package when either of these applies:

- Apps or libraries reuse the code through a meaningful shared interface.
- The code needs particular attention because of its product importance, safety requirements, or load-bearing role, even if it has only one consumer.

A second consumer is not a prerequisite for the latter boundary. Keep the reason for the package clear so its focused responsibility survives later changes.

## Keep libraries generic and composable

Avoid references to a particular product's requirements in reusable library APIs and implementation. Keep product policy and integrations in the consuming app or in a plugin, with the library exposing the capability they need.

Focus each package on one small subset of problems. Prefer several focused packages that compose over one bloated package; package count alone is not a reason to combine unrelated responsibilities.

Make systems extensible by default, with a focused core and plugins built on top, unless that design drastically increases complexity. Keep extension points proportional to the capability being extended; extensibility does not require a large plugin framework.

For example, a parsing core can expose an extension interface while separate plugins implement particular formats. The consuming application supplies its product-specific validation policy.
