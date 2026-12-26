import benchResults from "@schema-benchmarks/bench/bench.json";
import { expect } from "storybook/test";

import { downloadCountHandlers } from "#src/routes/_benchmarks/-components/count.mocks";
import { Bar } from "#src/shared/components/table/bar";
import preview from "#storybook/preview";

import { CodecList } from ".";

import "./index.css";

const results = benchResults.codec.slice(0, 5);

const meta = preview.meta({
  component: CodecList,
  parameters: { layout: "padded" },
  beforeEach({ msw }) {
    msw.use(...downloadCountHandlers);
  },
});

export const Default = meta.story({
  args: {
    results,
    encodeScaler: Bar.getScale(
      results.map((r) => r.encode.mean),
      { lowerBetter: true },
    ),
    decodeScaler: Bar.getScale(
      results.map((r) => r.decode.mean),
      { lowerBetter: true },
    ),
  },
  play: async ({ canvas, userEvent }) => {
    const [item] = await canvas.findAllByRole("listitem");
    await userEvent.click(item!.querySelector("summary")!);
    const medians = canvas.getAllByText("Median").slice(0, 2);
    for (const median of medians) await expect(median).toBeVisible();
  },
});
