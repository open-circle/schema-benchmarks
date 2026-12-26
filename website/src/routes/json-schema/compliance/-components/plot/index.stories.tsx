import jsonSchemaResults from "@schema-benchmarks/bench/json-schema.json";
import { expect, waitFor } from "storybook/test";

import preview from "#storybook/preview";

import { BaseCompliancePlot } from ".";

const { compliance } = jsonSchemaResults;
const validation = compliance.validation?.["draft2020-12"] ?? [];
const semantics = compliance.semantics?.["draft2020-12"] ?? [];
const roundtrip = compliance.roundtrip?.["draft2020-12"] ?? [];

const meta = preview.meta({
  title: "Features/JsonSchema/Compliance/Plot",
  component: BaseCompliancePlot,
  parameters: { layout: "padded" },
});

export const Validation = meta.story({
  args: {
    results: { validation },
    types: ["validation"],
  },
});

export const AllVariants = meta.story({
  args: Validation.input.args,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const getBars = () => canvasElement.querySelectorAll(".ts-chart__bar:last-of-type > *");
    const libraries = new Set(validation.map((result) => result.libraryName));
    await waitFor(() => expect(getBars()).toHaveLength(libraries.size));
    await userEvent.click(canvas.getByRole("checkbox", { name: "Show all variants" }));
    await waitFor(() => expect(getBars()).toHaveLength(validation.length));
  },
});

export const Comparison = meta.story({
  args: {
    results: { semantics, roundtrip },
    types: ["semantics", "roundtrip"],
  },
});
