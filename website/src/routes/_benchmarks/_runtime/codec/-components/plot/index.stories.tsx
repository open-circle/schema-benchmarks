import benchResults from "@schema-benchmarks/bench/bench.json";
import { expect } from "storybook/test";

import preview from "#storybook/preview";

import { BaseCodecPlot } from "./index.js";

const meta = preview.meta({
  title: "Features/Benchmark/Runtime/Codec/Plot",
  component: BaseCodecPlot,
});

export const Default = meta.story({
  args: {
    data: benchResults.codec,
  },
});

export const LinearScale = meta.story({
  args: Default.input.args,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("checkbox", { name: "Use logarithmic scale" });
    await expect(toggle).toBeChecked();
    await expect(await canvas.findByText("Time (log scale)")).toBeInTheDocument();
    await userEvent.click(toggle);
    await expect(await canvas.findByText("Time")).toBeInTheDocument();
  },
});
