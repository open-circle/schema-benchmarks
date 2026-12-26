import { expect } from "storybook/test";

import { Scaler } from "#src/shared/components/scaler";
import preview from "#storybook/preview";

import { Comparison, ComparisonInfo, getRatio } from "./comparison";

const meta = preview.meta({
  component: Comparison,
  args: {
    compareResult: { libraryName: "zod", note: "compile" },
    ratioScaler: Scaler.getScale([-4, 4], { type: "stat", lowerBetter: true }),
  },
});

export const Slower = meta.story({
  args: { ratio: getRatio(300, 100) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("3x")).toBeVisible();
    await expect(canvas.getByLabelText("Slower than zod (compile)")).toBeVisible();
  },
});

export const Faster = meta.story({
  args: { ratio: getRatio(100, 300) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("3x")).toBeVisible();
    await expect(canvas.getByLabelText("Faster than zod (compile)")).toBeVisible();
  },
});

export const SlightlySlower = meta.story({
  args: { ratio: getRatio(104, 100) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("~1x")).toBeVisible();
    await expect(canvas.getByLabelText("About the same as zod (compile)")).toBeVisible();
  },
});

export const SlightlyFaster = meta.story({
  args: { ratio: getRatio(100, 104) },
  play: SlightlySlower.input.play,
});

export const JustOverThreshold = meta.story({
  args: { ratio: getRatio(106, 100) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("1.06x")).toBeVisible();
    await expect(canvas.getByLabelText("Slower than zod (compile)")).toBeVisible();
  },
});

export const Equal = meta.story({
  args: { ratio: getRatio(100, 100) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("1x")).toBeVisible();
    await expect(canvas.getByLabelText("Equal")).toBeVisible();
  },
});

export const NotComparable = meta.story({
  args: { ratio: getRatio(100, 0) },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Not comparable")).toBeVisible();
  },
});

export const Info = meta.story({
  args: Equal.input.args,
  render: () => <ComparisonInfo />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(await canvas.findByRole("tooltip")).toHaveTextContent("within 5%");
  },
});
