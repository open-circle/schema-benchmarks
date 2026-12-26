import { execFileSync } from "node:child_process";
import * as fs from "node:fs";

import { format } from "vite-plus/fmt";
import { parseDocument } from "yaml";

const toolchain = JSON.parse(
  execFileSync("vp", ["toolchain", "--global", "--json"], { encoding: "utf8" }),
) as { nodes?: Array<{ id: string; version?: string }> };
const version = toolchain.nodes?.find((node) => node.id === "rolldown")?.version;
if (!version) throw new Error("Could not determine the bundled Rolldown version");

const file = "pnpm-workspace.yaml";
const workspace = parseDocument(fs.readFileSync(file, "utf8"));
if (workspace.errors.length)
  throw new AggregateError(workspace.errors, "Failed to parse pnpm-workspace.yaml");
const vitestVersion = workspace.getIn(["catalog", "vitest"]);
if (typeof vitestVersion !== "string")
  throw new Error("Could not determine the Vitest catalog version");
workspace.setIn(["overrides", "rolldown"], version);
workspace.setIn(["catalog", "@vitest/expect"], vitestVersion);
const formatted = await format(file, workspace.toString());
if (formatted.errors.length)
  throw new AggregateError(formatted.errors, "Failed to format pnpm-workspace.yaml");
fs.writeFileSync(file, formatted.code);
process.stdout.write(`Aligned Rolldown override with Vite+: ${version}\n`);
process.stdout.write(`Aligned @vitest/expect with Vitest: ${vitestVersion}\n`);
