import { describe, expect, it } from "vite-plus/test";

import { getGroupedRows, rowHeight } from "./rows";

const getRows = (keys: Array<string>) =>
  getGroupedRows(
    keys,
    (key) => key[0]!,
    (key) => key,
  );

describe("getGroupedRows", () => {
  it("keeps groups together, with a gap after each", () => {
    const { domain, height } = getRows(["a1", "b1", "a2"]);
    expect(domain).toEqual(["a1", "a2", "gap:a", "b1", "gap:b"]);
    expect(height).toBe(5 * rowHeight);
  });

  it("labels the middle of each group", () => {
    const { labels } = getRows(["a1", "b1", "b2", "c1", "c2", "c3"]);
    expect(Array.from(labels)).toEqual([
      ["a1", { group: "a", dy: 0 }],
      ["b1", { group: "b", dy: rowHeight / 2 }],
      ["c2", { group: "c", dy: 0 }],
    ]);
  });
});
