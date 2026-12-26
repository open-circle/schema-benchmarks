import jsonSchemaResults from "@schema-benchmarks/bench/json-schema.json";
import { expect } from "storybook/test";

import { downloadCountHandlers } from "#src/routes/_benchmarks/-components/count.mocks";
import { Bar } from "#src/shared/components/table/bar";
import preview from "#storybook/preview";

import { ToJsonList } from ".";

import "#src/routes/json-schema/_conversion/from-json/-components/list/index.css";

const results = jsonSchemaResults.conversion.toJson.slice(0, 5);

const meta = preview.meta({
  component: ToJsonList,
  parameters: { layout: "padded" },
  beforeEach({ msw }) {
    msw.use(...downloadCountHandlers);
  },
});

export const Default = meta.story({
  args: {
    results,
    meanScaler: Bar.getScale(
      results.map((r) => r.mean),
      { lowerBetter: true },
    ),
  },
  play: async ({ canvas, userEvent }) => {
    const [item] = await canvas.findAllByRole("listitem");
    await userEvent.click(item!.querySelector("summary")!);
    const medians = canvas.getAllByText("Median").slice(0, 1);
    for (const median of medians) await expect(median).toBeVisible();
  },
});
