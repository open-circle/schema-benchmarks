import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";

import { describe, expect, it } from "vite-plus/test";

import { writeFormatted } from "./node.ts";

const makeTempDir = () => fs.mkdtempDisposable(path.join(os.tmpdir(), "write-formatted-"));

describe("writeFormatted", () => {
  it("should format contents for the file's type", async () => {
    await using dir = await makeTempDir();
    const file = path.join(dir.path, "workspace.yaml");
    await writeFormatted(file, "skills: [ react-start ]\n");
    expect(await fs.readFile(file, "utf8")).toBe("skills: [react-start]\n");
  });
  it("should keep the existing file when contents can't be parsed", async () => {
    await using dir = await makeTempDir();
    const file = path.join(dir.path, "constants.ts");
    await fs.writeFile(file, "export {};\n");
    await expect(writeFormatted(file, "export default {")).rejects.toThrow(AggregateError);
    expect(await fs.readFile(file, "utf8")).toBe("export {};\n");
  });
});
