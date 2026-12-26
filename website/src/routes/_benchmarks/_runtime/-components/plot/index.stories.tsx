import benchResults from "@schema-benchmarks/bench/bench.json";
import { expect } from "storybook/test";

import preview from "#storybook/preview";

import { BaseBenchPlot } from "./index.js";

const meta = preview.meta({
  title: "Features/Benchmark/Runtime/Plot",
  component: BaseBenchPlot,
});

export const Initialization = meta.story({
  args: {
    data: benchResults.initialization,
  },
});

export const Validation = meta.story({
  args: {
    data: benchResults.validation.valid,
  },
});

export const Parsing = meta.story({
  args: {
    data: benchResults.parsing.valid,
  },
});

export const Standard = meta.story({
  args: {
    data: benchResults.standard.valid,
  },
});

export const LinearScale = meta.story({
  args: Initialization.input.args,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("checkbox", { name: "Use logarithmic scale" });
    await expect(toggle).toBeChecked();
    await expect(await canvas.findByText("Time (log scale)")).toBeInTheDocument();
    await userEvent.click(toggle);
    await expect(await canvas.findByText("Time")).toBeInTheDocument();
  },
});
