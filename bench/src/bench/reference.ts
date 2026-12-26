/**
 * Fixed workloads for comparing the speed of the machines that benchmarks run on.
 *
 * Changing anything here makes new reference timings incomparable with older ones, so these
 * deliberately avoid the benchmarked libraries and the shared test data, which both change.
 */

const createItem = (id: number) => ({
  id,
  title: `Item number ${id}`,
  type: id % 2 ? "jpg" : "png",
  size: id * 1_000,
  url: `https://www.example.com/images/${id}`,
});

const data: unknown = {
  id: 1,
  title: "Reference product",
  price: 89,
  tags: ["fruit", "red", "round", "sweet"],
  items: Array.from({ length: 6 }, (_, index) => createItem(index + 1)),
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;
const isText = (value: unknown) =>
  typeof value === "string" && value.length >= 1 && value.length <= 100;
const isUrl = (value: unknown) =>
  typeof value === "string" && /^https?:\/\/[^\s/]+\/\S*$/.test(value);

/** Direct checks, like those of a compiled validator. */
function checks() {
  return (
    isRecord(data) &&
    typeof data.id === "number" &&
    isText(data.title) &&
    typeof data.price === "number" &&
    data.price >= 1 &&
    Array.isArray(data.tags) &&
    data.tags.every(isText) &&
    Array.isArray(data.items) &&
    data.items.every(
      (item: unknown) =>
        isRecord(item) &&
        typeof item.id === "number" &&
        isText(item.title) &&
        (item.type === "jpg" || item.type === "png") &&
        typeof item.size === "number" &&
        isUrl(item.url),
    )
  );
}

type Node =
  | { kind: "check"; check: (value: unknown) => boolean }
  | { kind: "array"; item: Node }
  | { kind: "object"; entries: Record<string, Node> };

interface Outcome {
  output: unknown;
  issues: Array<{ path: Array<string | number> }>;
}

const number: Node = { kind: "check", check: (value) => typeof value === "number" };
const text: Node = { kind: "check", check: isText };
const tree: Node = {
  kind: "object",
  entries: {
    id: number,
    title: text,
    price: number,
    tags: { kind: "array", item: text },
    items: {
      kind: "array",
      item: {
        kind: "object",
        entries: {
          id: number,
          title: text,
          type: { kind: "check", check: (value) => value === "jpg" || value === "png" },
          size: number,
          url: { kind: "check", check: isUrl },
        },
      },
    },
  },
};

function walk(node: Node, value: unknown, path: Array<string | number>): Outcome {
  const issues: Outcome["issues"] = [];
  switch (node.kind) {
    case "check": {
      if (!node.check(value)) issues.push({ path });
      return { output: value, issues };
    }
    case "array": {
      if (!Array.isArray(value)) return { output: value, issues: [{ path }] };
      const output: Array<unknown> = [];
      for (const [index, item] of value.entries()) {
        const result = walk(node.item, item, [...path, index]);
        output.push(result.output);
        issues.push(...result.issues);
      }
      return { output, issues };
    }
    case "object": {
      if (!isRecord(value)) return { output: value, issues: [{ path }] };
      const output: Record<string, unknown> = {};
      for (const [key, child] of Object.entries(node.entries)) {
        const result = walk(child, value[key], [...path, key]);
        output[key] = result.output;
        issues.push(...result.issues);
      }
      return { output, issues };
    }
  }
}

/** Walk a schema and copy the data, like a library that doesn't compile its schemas. */
const interpret = () => walk(tree, data, []);

let compileCount = 0;

/** Generate a function and call it once, like a library that compiles its schemas. */
function compile() {
  const lines = Array.from(
    { length: 40 },
    (_, index) =>
      `if (typeof value.key${index} !== "undefined" && value.key${index}.length > ${index}) return false;`,
  );
  // The count makes each source unique, as V8 would otherwise reuse the compiled code.
  // oxlint-disable-next-line typescript/no-implied-eval
  const validate = new Function(
    "value",
    `/* ${compileCount++} */ ${lines.join("\n")} return true;`,
  );
  return validate(data);
}

export const referenceWorkloads = { checks, interpret, compile };
