import jsonSchemaResults from "@schema-benchmarks/bench/json-schema.json";
import { shallowFilter } from "@schema-benchmarks/utils";
import { expect } from "storybook/test";

import preview from "#storybook/preview";

import { BaseJsonConversionPlot } from ".";

const meta = preview.meta({
  title: "Features/JsonSchema/Plot",
  component: BaseJsonConversionPlot,
});

export const JsonSchema = meta.story({
  args: {
    data: jsonSchemaResults.conversion.toJson.filter(
      shallowFilter({
        target: "draft-2020-12",
        direction: "input",
      }),
    ),
  },
});

export const LinearScale = meta.story({
  args: JsonSchema.input.args,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("checkbox", { name: "Use logarithmic scale" });
    await expect(toggle).toBeChecked();
    await expect(await canvas.findByText("Time (log scale)")).toBeInTheDocument();
    await userEvent.click(toggle);
    await expect(await canvas.findByText("Time")).toBeInTheDocument();
  },
});
