import { expect } from "storybook/test";

import preview from "#storybook/preview";

import { TimingButton, TimingStats } from "./timing";

const meta = preview.meta({
  component: TimingButton,
});

export const Default = meta.story({
  args: {
    timing: { mean: 0.00007114, p50: 0.00007, rme: 0.234, samplesCount: 12_435_886 },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(await canvas.findByRole("tooltip")).toHaveTextContent("Median70 ns");
    await expect(canvas.getByRole("tooltip")).toHaveTextContent("±0.23%");
    await expect(canvas.getByRole("tooltip")).not.toHaveTextContent("noisy");
  },
});

export const Noisy = meta.story({
  args: {
    timing: { mean: 0.004321, p50: 0.001495, rme: 31.6, samplesCount: 231_428 },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(await canvas.findByRole("tooltip")).toHaveTextContent("±31.6% (noisy)");
    await expect(canvas.getByRole("tooltip")).toHaveTextContent("treat this result with caution");
  },
});

export const Stats = meta.story({
  args: Noisy.input.args,
  render: ({ timing }) => (
    <dl style={{ width: "16rem" }}>
      <TimingStats timing={timing} />
    </dl>
  ),
});

export const MeanOnlyStats = meta.story({
  args: { timing: { mean: 0.00007114 } },
  render: ({ timing }) => (
    <dl style={{ width: "16rem" }}>
      <div>
        <dt>Mean</dt>
        <dd>71 ns</dd>
      </div>
      <TimingStats timing={timing} />
    </dl>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.queryByText("Median")).not.toBeInTheDocument();
  },
});
