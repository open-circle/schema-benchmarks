import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";

import { describe, expect, it, onTestFinished } from "vite-plus/test";

import { writeFormatted } from "./node.ts";

async function tempFile(name: string) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "write-formatted-"));
  onTestFinished(() => fs.rm(dir, { recursive: true }));
  return path.join(dir, name);
}

describe("writeFormatted", () => {
  it("should format contents for the file's type", async () => {
    const file = await tempFile("workspace.yaml");
    await writeFormatted(file, "skills: [ react-start ]\n");
    expect(await fs.readFile(file, "utf8")).toBe("skills: [react-start]\n");
  });
  it("should keep the existing file when contents can't be parsed", async () => {
    const file = await tempFile("constants.ts");
    await fs.writeFile(file, "export {};\n");
    await expect(writeFormatted(file, "export default {")).rejects.toThrow(AggregateError);
    expect(await fs.readFile(file, "utf8")).toBe("export {};\n");
  });
});
