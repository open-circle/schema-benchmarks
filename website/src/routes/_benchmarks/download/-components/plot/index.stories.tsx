import downloadResults from "@schema-benchmarks/bench/download.json";
import { expect, waitFor } from "storybook/test";

import preview from "#storybook/preview";

import { BaseDownloadPlot } from "./index.js";

const meta = preview.meta({
  title: "Features/Benchmark/Download/Plot",
  component: BaseDownloadPlot,
  parameters: { layout: "padded" },
});

export const Default = meta.story({
  args: {
    data: downloadResults.minified,
    minify: "minified",
  },
});

export const AllVariants = meta.story({
  args: Default.input.args,
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const getBars = () => canvasElement.querySelectorAll(".ts-chart__bar > *");
    const libraries = new Set(args.data.map((result) => result.libraryName));
    await waitFor(() => expect(getBars()).toHaveLength(libraries.size));
    await userEvent.click(canvas.getByRole("checkbox", { name: "Show all variants" }));
    await waitFor(() => expect(getBars()).toHaveLength(args.data.length));
  },
});
